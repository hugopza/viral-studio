"""YouTube upload. Private by default; never publishes on its own.

Credentials live in secrets/ (git-ignored): youtube_client.json (OAuth desktop client from Google Cloud)
and youtube_token.json (written after the owner signs in once in the browser).
Every upload is recorded in output/<id>/youtube.json so a retry never uploads the same video twice.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SECRETS = ROOT / "secrets"
SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]
PRIVACY = {"private", "unlisted", "public"}
ENGINES = {"supertonic": "Supertonic 3", "kokoro": "Kokoro"}


def credentials(interactive: bool = False):
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    token = SECRETS / "youtube_token.json"
    creds = Credentials.from_authorized_user_file(str(token), SCOPES) if token.exists() else None
    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request())
    if not creds or not creds.valid:
        if not interactive:
            raise SystemExit("No YouTube sign-in yet: run  python main.py youtube-auth  (opens the browser once).")
        from google_auth_oauthlib.flow import InstalledAppFlow
        creds = InstalledAppFlow.from_client_secrets_file(str(SECRETS / "youtube_client.json"), SCOPES).run_local_server(port=0)
    token.write_text(creds.to_json(), "utf8")
    return creds


def metadata(video: str) -> dict:
    """Title, description (sources and AI-voice disclosure) and tags from the episode's own files."""
    vdir = ROOT / "videos" / video
    script = json.loads((vdir / "script.json").read_text("utf8"))
    src = json.loads((vdir / "sources.json").read_text("utf8"))
    urls = list(dict.fromkeys(src["sources"].values()))
    desc = [script["lines"][0]["text"], "", "Fuentes:", *urls, "",
            f"Animación hecha con código. Voz narradora generada por IA ({ENGINES.get(script['voice']['engine'], script['voice']['engine'])}).", "", "#Shorts #curiosidades #ciencia #historia"]
    title = script["title"]
    return {"snippet": {"title": title[:100], "description": "\n".join(desc)[:5000], "tags": ["curiosidades", "shorts", "animación"],
                        "categoryId": "27", "defaultLanguage": "es", "defaultAudioLanguage": "es"},
            "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": False}}


def upload(video: str, privacy: str = "private", dry_run: bool = False) -> dict:
    if privacy not in PRIVACY:
        raise SystemExit(f"privacy must be one of {sorted(PRIVACY)}")
    out = ROOT / "output" / video
    mp4, log = out / "video.mp4", out / "youtube.json"
    report = json.loads((out / "quality-report.json").read_text("utf8"))
    if not report.get("passed"):
        raise SystemExit("The last build did not pass its checks: not uploading.")
    if log.exists() and json.loads(log.read_text("utf8")).get("sha256") == report["sha256"]:
        raise SystemExit(f"This exact video is already uploaded: {log.read_text('utf8')}")
    body = metadata(video); body["status"]["privacyStatus"] = privacy
    if dry_run:
        return body
    from googleapiclient.discovery import build
    from googleapiclient.http import MediaFileUpload
    yt = build("youtube", "v3", credentials=credentials())
    req = yt.videos().insert(part="snippet,status", body=body, media_body=MediaFileUpload(str(mp4), mimetype="video/mp4", chunksize=8 << 20, resumable=True))
    res = None
    while res is None:
        _, res = req.next_chunk()
    rec = {"youtube_id": res["id"], "url": f"https://youtube.com/shorts/{res['id']}", "privacy_requested": privacy,
           "privacy_now": res.get("status", {}).get("privacyStatus"), "sha256": report["sha256"]}
    log.write_text(json.dumps(rec, indent=1), "utf8")
    return rec
