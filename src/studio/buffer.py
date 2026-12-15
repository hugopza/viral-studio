"""TikTok through Buffer's public API (GraphQL at api.buffer.com, uploads over tus at uploads.buffer.com).

Default is a Buffer DRAFT: nothing reaches TikTok until the owner schedules it in Buffer, or asks for
--mode queue / now. The API key lives in secrets/buffer.env (git-ignored) and is never printed.
Each upload is recorded in output/<id>/buffer.json so the same build is never posted twice.
Docs: https://developers.buffer.com/llms.txt
"""
import base64, json, re, urllib.error, urllib.request
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
API, UPLOADS, CHUNK = "https://api.buffer.com", "https://uploads.buffer.com/uploads", 48 << 20
MODES = {"draft": ("addToQueue", True), "queue": ("addToQueue", False), "now": ("shareNow", False)}


def _key() -> str:
    m = re.search(r"^BUFFER_API_KEY=(.*)$", (ROOT / "secrets/buffer.env").read_text("utf-8-sig"), re.M)
    if not m or not m.group(1).strip():
        raise SystemExit("No Buffer API key in secrets/buffer.env")
    return m.group(1).strip()


def _req(url, data=None, headers=None, method="POST"):
    h = {"Authorization": f"Bearer {_key()}", "User-Agent": "viral-studio", **(headers or {})}
    try:
        with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=h, method=method), timeout=300) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:  # never echo headers: they carry the key
        raise SystemExit(f"Buffer {method} {urlparse(url).netloc} failed: HTTP {e.code} {e.read()[:300]!r}")


def gql(query: str, variables: dict | None = None) -> dict:
    _, _, body = _req(API, json.dumps({"query": query, "variables": variables or {}}).encode(), {"Content-Type": "application/json"})
    r = json.loads(body)
    if r.get("errors"):
        raise SystemExit(f"Buffer API error: {r['errors']}")
    return r["data"]


def tiktok_channel() -> tuple[str, str, str]:
    """(organization id, channel id, channel name) of the only TikTok channel; refuses to guess between several."""
    found = []
    for o in gql("query { account { organizations { id name } } }")["account"]["organizations"]:
        q = "query C($organizationId: OrganizationId!) { channels(input: { organizationId: $organizationId }) { id name service } }"
        found += [(o["id"], c["id"], c["name"]) for c in gql(q, {"organizationId": o["id"]})["channels"] if c["service"] == "tiktok"]
    if len(found) != 1:
        raise SystemExit(f"Expected exactly one TikTok channel in Buffer, found {len(found)}")
    return found[0]


def caption(video: str) -> str:
    vdir = ROOT / "videos" / video
    script = json.loads((vdir / "script.json").read_text("utf8"))
    hosts = list(dict.fromkeys(urlparse(u).netloc.removeprefix("www.") for u in json.loads((vdir / "sources.json").read_text("utf8"))["sources"].values()))
    return (f"{script['lines'][0]['text']}\n\nFuentes: {', '.join(hosts)}.\nAnimación hecha con código. Voz narradora generada por IA."
            "\n\n#curiosidades #aprendeentiktok #animacion")[:2000]


def upload_asset(path: Path, org: str) -> dict:
    meta = ",".join(f"{k} {base64.b64encode(v.encode()).decode()}" for k, v in (("filename", path.name), ("organizationId", org)))
    size, tus = path.stat().st_size, {"Tus-Resumable": "1.0.0"}
    _, h, _ = _req(UPLOADS, b"", {**tus, "Upload-Length": str(size), "Upload-Metadata": meta, "Content-Length": "0"})
    loc = h.get("Location") or h.get("location")
    loc = loc if loc.startswith("http") else f"https://uploads.buffer.com{loc}"
    off, body = 0, b""
    with path.open("rb") as f:
        while off < size:
            part = f.read(CHUNK)
            _, h, body = _req(loc, part, {**tus, "Upload-Offset": str(off), "Content-Type": "application/offset+octet-stream"}, "PATCH")
            off += len(part)
    asset = json.loads(body)
    if asset.get("status") != "ready":
        raise SystemExit(f"Buffer did not accept the video: {asset}")
    return asset


def post(video: str, mode: str = "draft", dry_run: bool = False) -> dict:
    if mode not in MODES:
        raise SystemExit(f"mode must be one of {sorted(MODES)}")
    out = ROOT / "output" / video
    report = json.loads((out / "quality-report.json").read_text("utf8"))
    if not report.get("passed"):
        raise SystemExit("The last build did not pass its checks: not posting.")
    log = out / "buffer.json"
    if log.exists() and json.loads(log.read_text("utf8")).get("sha256") == report["sha256"]:
        raise SystemExit(f"This exact video is already in Buffer: {log.read_text('utf8')}")
    text = caption(video)
    org, channel, name = tiktok_channel()
    if dry_run:
        return {"channel": name, "mode": mode, "caption": text}
    asset = upload_asset(out / "video.mp4", org)
    share, draft = MODES[mode]
    m = """mutation P($input: CreatePostInput!) { createPost(input: $input) {
      ... on PostActionSuccess { post { id status dueAt } } ... on MutationError { message } } }"""
    inp = {"text": text, "channelId": channel, "schedulingType": "automatic", "mode": share, "saveToDraft": draft,
           "assets": [{"video": {"id": asset["id"], "metadata": {"thumbnailOffset": 1500}}}]}
    res = gql(m, {"input": inp})["createPost"]
    if "post" not in res:
        raise SystemExit(f"Buffer refused the post: {res}")
    rec = {"channel": name, "mode": mode, "buffer_post": res["post"], "asset_id": asset["id"], "sha256": report["sha256"]}
    log.write_text(json.dumps(rec, indent=1), "utf8")
    return rec
