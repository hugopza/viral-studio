"""YouTube upload. Private by default; never publishes on its own.

Credentials live in secrets/ (git-ignored): youtube_client.json (OAuth desktop client from Google Cloud)
and youtube_token.json (written after the owner signs in once in the browser).
Every upload is recorded in output/<id>/youtube.json so a retry never uploads the same video twice.
"""
import json
from urllib.parse import urlparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SECRETS = ROOT / "secrets"
SCOPES = ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube",
          "https://www.googleapis.com/auth/yt-analytics.readonly"]
PRIVACY = {"private", "unlisted", "public"}
ENGINES = {"supertonic": "Supertonic 3", "kokoro": "Kokoro"}


def credentials(interactive: bool = False):
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    token = SECRETS / "youtube_token.json"
    creds = Credentials.from_authorized_user_file(str(token)) if token.exists() else None
    if creds and not set(SCOPES) <= set(creds.scopes or []):
        creds = None  # signed in with fewer permissions than we now need: sign in again
    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request())
    if not creds or not creds.valid:
        if not interactive:
            raise SystemExit("YouTube sign-in missing or needs new permissions: run  python main.py youtube-auth  (opens the browser once).")
        from google_auth_oauthlib.flow import InstalledAppFlow
        creds = InstalledAppFlow.from_client_secrets_file(str(SECRETS / "youtube_client.json"), SCOPES).run_local_server(port=0)
    token.write_text(creds.to_json(), "utf8")
    return creds


def metadata(video: str) -> dict:
    """Title, description (sources and AI-voice disclosure) and tags from the episode's own files."""
    vdir = ROOT / "videos" / video
    script = json.loads((vdir / "script.json").read_text("utf8"))
    src = json.loads((vdir / "sources.json").read_text("utf8"))
    if not script.get("description"):
        raise SystemExit(f"videos/{video}/script.json has no 'description': write one about the video before uploading.")
    names = {"nps.gov": "National Park Service (EE. UU.)", "historylink.org": "HistoryLink", "sciencedaily.com": "ScienceDaily",
             "cordis.europa.eu": "CORDIS (Comisión Europea)", "nationalgeographic.com": "National Geographic", "nbcnews.com": "NBC News",
             "nobelprize.org": "Fundación Nobel", "aps.org": "American Physical Society", "nasa.gov": "NASA"}
    hosts = [urlparse(u).netloc.removeprefix("www.") for u in src["sources"].values()]
    def label(h):
        return next((n for k, n in names.items() if h == k or h.endswith("." + k)), h)
    cited = list(dict.fromkeys(label(h) for h in hosts if "wikipedia" not in h))
    tags = " ".join("#" + t for t in script.get("hashtags", ["curiosidades"])) + " #Shorts"
    desc = [script["description"], "", "📚 Fuentes: " + ", ".join(cited) + ".",
            f"🎙️ Animación hecha con código. Voz narradora generada por IA ({ENGINES.get(script['voice']['engine'], script['voice']['engine'])}).", "", tags]
    title = script["title"]
    return {"snippet": {"title": title[:100], "description": "\n".join(desc)[:5000], "tags": list(dict.fromkeys(script.get("hashtags", []) + ["curiosidades", "animación"])),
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
    rec["thumbnail"] = thumbnail(video, yt)
    return rec


def thumbnail(video: str, yt=None) -> str:
    """Render the cover named in script.json and set it on the uploaded video. Never fails the upload."""
    from googleapiclient.http import MediaFileUpload
    script = json.loads((ROOT / "videos" / video / "script.json").read_text("utf8"))
    log = ROOT / "output" / video / "youtube.json"
    if "cover" not in script or not log.exists():
        return "skipped: no cover in script.json or video not uploaded"
    from studio import render
    img = render.cover(video, script["cover"]["t"], script["cover"]["lines"], ROOT / "output" / video / "cover.jpg")
    if yt is None:
        from googleapiclient.discovery import build
        yt = build("youtube", "v3", credentials=credentials())
    try:
        yt.thumbnails().set(videoId=json.loads(log.read_text("utf8"))["youtube_id"], media_body=MediaFileUpload(str(img), mimetype="image/jpeg")).execute()
        return "set"
    except Exception as e:  # e.g. 403 when the channel is not phone-verified
        return f"not set: {str(e)[:300]}"


def _yt():
    from googleapiclient.discovery import build
    return build("youtube", "v3", credentials=credentials())


def uploaded() -> dict:
    """video id -> youtube id for everything uploaded from this machine."""
    return {p.parent.name: json.loads(p.read_text("utf8"))["youtube_id"] for p in sorted((ROOT / "output").glob("*/youtube.json"))}


def status() -> list:
    """Privacy, scheduled time, publish time and counts for each uploaded video."""
    ids = uploaded()
    if not ids:
        return []
    res = _yt().videos().list(part="status,statistics,snippet", id=",".join(ids.values())).execute()
    by = {it["id"]: it for it in res.get("items", [])}
    rows = []
    for v, yid in ids.items():
        it = by.get(yid, {})
        st, sn, stats = it.get("status", {}), it.get("snippet", {}), it.get("statistics", {})
        rows.append({"video": v, "youtube_id": yid, "privacy": st.get("privacyStatus", "missing"), "publish_at": st.get("publishAt"),
                     "published": sn.get("publishedAt"), "views": int(stats.get("viewCount", 0)), "likes": int(stats.get("likeCount", 0)),
                     "comments": int(stats.get("commentCount", 0))})
    return rows


def schedule(video: str, when: str) -> dict:
    """Keep the video private and let YouTube make it public at `when` (ISO 8601 with offset, e.g. 2026-12-18T19:00:00+01:00)."""
    from datetime import datetime, timezone
    t = datetime.fromisoformat(when)
    if t.tzinfo is None or t <= datetime.now(timezone.utc):
        raise SystemExit("Give a future time with its UTC offset, e.g. 2026-12-18T19:00:00+01:00")
    yid = uploaded()[video]
    yt = _yt()
    cur = yt.videos().list(part="status", id=yid).execute()["items"][0]["status"]
    if cur["privacyStatus"] != "private":
        raise SystemExit(f"{video} is already {cur['privacyStatus']}: only private videos can be scheduled")
    keep = {k: cur[k] for k in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids") if k in cur}
    body = {"id": yid, "status": {**keep, "privacyStatus": "private", "publishAt": t.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")}}
    res = yt.videos().update(part="status", body=body).execute()
    return {"video": video, "privacy": res["status"]["privacyStatus"], "publish_at": res["status"].get("publishAt")}


def make_private(youtube_id: str) -> dict:
    """Hide a published copy (e.g. an old upload being replaced by a re-upload); it is not deleted."""
    yt = _yt()
    cur = yt.videos().list(part="status", id=youtube_id).execute()["items"][0]["status"]
    keep = {k: cur[k] for k in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids") if k in cur}
    res = yt.videos().update(part="status", body={"id": youtube_id, "status": {**keep, "privacyStatus": "private"}}).execute()
    return {"youtube_id": youtube_id, "privacy": res["status"]["privacyStatus"]}


def analytics(days: int = 28) -> list:
    """Per-video views, watch time and average % viewed from YouTube Analytics (channel owner only)."""
    from datetime import date, timedelta
    from googleapiclient.discovery import build
    ya = build("youtubeAnalytics", "v2", credentials=credentials())
    ids = uploaded()
    r = ya.reports().query(ids="channel==MINE", startDate=str(date.today() - timedelta(days=days)), endDate=str(date.today()),
                           metrics="views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,subscribersGained",
                           dimensions="video", filters="video==" + ",".join(ids.values()), sort="-views").execute()
    name = {y: v for v, y in ids.items()}
    cols = [c["name"] for c in r.get("columnHeaders", [])]
    return [{**dict(zip(cols, row)), "video": name.get(row[0], row[0])} for row in r.get("rows", [])]
