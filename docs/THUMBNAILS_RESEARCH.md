# Thumbnails and covers for our Shorts: research note

Date: 2026-12-15. Question from Hugo: are thumbnails actually useful for our videos (animated, narrated Spanish curiosity shorts, 9:16, 30-60 s, YouTube Shorts first, TikTok later)?

Method: official pages were opened with a fetch tool and the quoted text below is what the tool returned from the page. Where a page could not be opened, that is stated. Nothing here was measured on our own channel; there are no numbers of ours yet.

## Verdict in short

- In the main Shorts feed (swipe player) and the TikTok For You feed, **no thumbnail is shown**: the video autoplays. That is where most Shorts views come from (YouTube's own statement, not a published number).
- Thumbnails/covers **do** show on secondary surfaces: YouTube search, channel Shorts tab, Home and Subscriptions shelves; TikTok profile grid and search. For a small curiosity channel whose topics are searchable ("pulpo coco", "palomas Big Bang"), search and the channel grid matter more than average.
- Since Jul-Nov 2026, custom Shorts thumbnails can be uploaded (Studio and, since 3 Nov 2026, the Data API `thumbnails.set`). Our existing `youtube.upload` scope is enough; the channel must be phone-verified.
- Cost for us is near zero (one extra frame from a pure function of `t`), so: **yes, export a dedicated cover frame and set it, but treat it as a cheap hygiene step, not a growth lever.** Do not spend design time on it until our own analytics show search/channel traffic is a meaningful share.

## 1. YouTube: official guidance on Shorts thumbnails

### 1.1 Can a custom thumbnail be set?

YouTube Help, "Add custom thumbnails on YouTube" (https://support.google.com/youtube/answer/72431?hl=en):
- "Below "Thumbnail," click **Upload file** to create a custom Shorts thumbnail from an image on your device."
- "For uploaded files, the recommended aspect ratio is 9:16."
- "Note: It may take time for your thumbnail changes to appear on YouTube."
- "You can choose from auto generated suggested options, or upload your own if your account is verified." (verification link: https://www.youtube.com/verify)
- Specs: "Have a resolution of 3840 x 2160 pixels for videos and 2160 x 3840 for Shorts", "with a minimum width of 640 pixels for videos and a minimum height of 640 pixels for Shorts", "Be uploaded in image formats such as JPG or PNG", "Desktop: 50 MB for video, Shorts, and podcast thumbnails."
- The Android version of the page (https://support.google.com/youtube/answer/72431?hl=en&co=GENIE.Platform%3DAndroid) describes the YouTube Studio app flow: Content, select the Short, Edit, Edit thumbnail, "To choose a custom thumbnail, tap Upload". It only describes editing after posting.

Eligibility, YouTube Help "intermediate and advanced features" (https://support.google.com/youtube/answer/9890437?hl=en): custom thumbnails are listed as an **intermediate** feature; "To do so, you must verify your phone number." Higher daily limits appear tied to advanced features (my reading of a flattened table; not certain).

### 1.2 Via the API (our pipeline)

YouTube Data API `thumbnails.set` (https://developers.google.com/youtube/data/reference/rest/v3/thumbnails/set):
- "Uploads a custom video thumbnail to YouTube and sets it for a video, including YouTube Shorts."
- "If called before video processing is complete, the custom thumbnail might not be applied to the Short."
- Scopes: "Requires one of the following OAuth scopes:" `youtube`, `youtubepartner`, `youtube.force-ssl`, `youtube.upload`. **Our current scope `youtube.upload` is sufficient; no re-consent needed.**
- Accepted MIME types `image/jpeg`, `image/png`; max 50 MiB (https://developers.google.com/youtube/v3/docs/thumbnails/set).

Errors (https://developers.google.com/youtube/v3/docs/errors, thumbnails.set section):
- 403 `forbidden`: "The authenticated user doesn't have permission to upload and set custom video thumbnails." Also returned if "custom thumbnail uploads are temporarily paused for channel security" or "if the video type doesn't support custom thumbnails."
- 429 `uploadRateLimitExceeded`: "The user has uploaded too many thumbnails recently. Try the request again later."
So the practical requirement is the channel's verification state (phone), not an extra scope.

Thumbnails resource (https://developers.google.com/youtube/v3/docs/thumbnails): `shortsAspectRatio` is "The Shorts aspect ratio (9:16) version of the thumbnail image", "available for YouTube Shorts that have a custom thumbnail set", "up to 2160px wide and 3840px tall", and "For YouTube Shorts, custom thumbnail images are center-cropped to a 9:16 portrait aspect ratio".

API revision history (https://developers.google.com/youtube/v3/revision_history):
- 3 Nov 2026: `thumbnails.set` "supports uploading custom thumbnails for YouTube Shorts after video processing is complete"; new `shortsAspectRatio` property.
- 14 Sep 2026: "the maximum file size for uploaded thumbnails has increased from 2MB to 50MB".

### 1.3 Timeline of changes (2023-2026)

| Date | What | Source | Strength |
|---|---|---|---|
| Aug 2023 | Shorts product lead Todd Sherman: creators should not bother with custom Shorts thumbnails because "most thumbnails are never seen" (TechCrunch paraphrase/quote of a YouTube video) | https://techcrunch.com/2023/08/25/youtube-demystifies-the-shorts-algorithm-views-and-answers-other-creator-questions/ (video: https://www.youtube.com/watch?v=n3jsYK_-aRU, not watched) | Press report of platform statement |
| Jul 2024 | Rene Ritchie (YouTube Creator Liaison) on the official blog: "Shorts can and do appear in Search, on the Home and Channel pages, and in other places where you can browse them" ... "like the Subs feed"; YouTube still weighing custom Shorts thumbnails | https://blog.youtube/creator-and-artist-stories/renes-top-five-july-25-2024/ | Official |
| Sep 2024 | Pick a frame for the Shorts thumbnail, then add text, filters, emojis; no image upload yet. Social Media Today: "Shorts thumbnails are not as important as regular video thumbnail images" because "most users come across Shorts clips within the Shorts feed" | https://www.socialmediatoday.com/news/youtube-adds-more-thumb-frame-editing-options-for-shorts/726120/ (cites https://www.youtube.com/watch?v=vTOPmY6IvMk, not watched) | Press report |
| 24 Jul 2026 | Official blog: "YouTube Partner Program creators can start uploading custom thumbnails for Shorts", expanding "to more creators over time"; desktop offers three suggested frames; mobile can "pick any frame from the video" | https://blog.youtube/news-and-events/youtube-studio-custom-thumbnail-updates/ ; Neal Mohan on X via https://www.tubefilter.com/2026/07/24/youtube-shorts-custom-thumbnails-neal-mohan-feature-update/amp/ | Official |
| Sep-Nov 2026 | API: 50 MB limit; Shorts support in `thumbnails.set` | revision history above | Official |
| 24 Nov 2026 | Social Media Today: "All users can now add custom thumbnails for their Shorts clips" | https://www.socialmediatoday.com/news/youtube-enables-custom-shorts-thumbnails/ | Press report; consistent with the Help page's "if your account is verified" wording, but I did not find a YouTube post saying "all users" |

### 1.4 Where a Shorts thumbnail is actually shown

- **Not shown** in the swipe Shorts player: confirmed indirectly by YouTube (Sherman 2023 "never seen"; Ritchie 2024 quoting the creator premise "most Shorts views come from the feed where there are no thumbnails", which he did not dispute).
- **Shown**: Search, Home, Channel pages, Subscriptions feed (Ritchie, official blog, above). vidIQ (practitioner, updated 5 Jun 2026, https://vidiq.com/blog/post/youtube-shorts-custom-thumbnails/) lists channel Shorts tab, Shorts shelf, search, subscriptions, home rail, and claims "A Shorts thumbnail never appears in the swipe-up Shorts player".
- No source gives a published split of Shorts views by surface. Our own YouTube Analytics "traffic source" report is the only way to know for our channel.

## 2. TikTok cover

- TikTok Content Posting API, Direct Post (https://developers.tiktok.com/doc/content-posting-api-reference-direct-post): `video_cover_timestamp_ms` = "The frame to use as the video cover, in milliseconds from the start of the video." "If omitted or invalid, TikTok uses the first frame." Scope `video.publish`. No custom-image cover field is documented: via API the cover is a frame of the video.
- TikTok's support page on covers (https://www.tiktok.com/support/faq_detail?id=7636670084584479253, redirected from support.tiktok.com) **could not be read** (JavaScript-only). A search-engine snippet attributed to it says a video cover is the thumbnail that previews your video "in places like your profile or search results" and can be chosen before posting with "Select cover". Treat as unverified.
- Third-party guides (unverified, conflicting): in-app upload of a custom cover image may exist; the profile grid crops the 9:16 cover (claims vary between 3:4 and 1:1), so keep the key element and text centred.
- Our pipeline already posts to TikTok via Buffer with `thumbnailOffset: 1500` (`src/studio/buffer.py`), i.e. the cover is the frame at 1.5 s. Role of the cover: as on YouTube, the For You feed autoplays; the cover matters on the profile grid (visitors who come from one video and browse the rest) and in search.

## 3. Evidence on thumbnail effects

### 3.1 Peer-reviewed (all on long-form YouTube, none on Shorts)

- Cui, Chung, Peng, Wang (2024), "Clicks for money: Predicting video views through a sentiment analysis of titles and thumbnails", Journal of Business Research 183, 114849, doi:10.1016/j.jbusres.2024.114849 (record: https://ideas.repec.org/a/eee/jbrese/v183y2024ics0148296324003539.html). 16,215 YouTube videos. Abstract: "strong sentiments in thumbnails, whether positive or negative, lead to more views"; strong sentiment in captions reduces views. University press summaries (Lingnan; pages returned 403 to me, content only via search snippets) add that faces, vivid colour and higher thumbnail resolution were associated with more views and long text with fewer. **Observational, correlational; I could not read the full text, so no effect sizes are given here.** Mean duration 177 s, so not Shorts.
- Koh & Cui (2022), "An exploration of the relation between the visual attributes of thumbnails and the view-through of videos: The case of branded video content", Decision Support Systems 160. Uses ML-extracted features (celebrity, colourfulness, brightness, image quality, complexity). A later paper cites it as finding colourfulness and brightness contribute to view-through. **Full text and effect sizes not verified.**
- Small studies found (Korean attitude survey; 16-thumbnail semiotic analysis) are too weak to use.

### 3.2 Platform tooling and what YouTube optimises

YouTube Help, "A/B test titles & thumbnails" (Test & Compare) (https://support.google.com/youtube/answer/13861714?hl=en):
- Winner is the option with "the highest watch time"; tests are optimised "for overall watch time over other metrics, like click-through-rate."
- "You are not able to A/B test Shorts, Scheduled Lives, and Premiere videos at this time." **So we cannot A/B test Shorts thumbnails on YouTube.**
- Desktop only, needs advanced features; "Your test should be completed within two weeks."
Implication: YouTube itself judges thumbnails by watch time share, not CTR. A misleading clickbait cover is penalised by its own logic.

### 3.3 Practitioner opinion (not evidence)

vidIQ, CapCut, Subscribr, Mark Studios, 1of10 and others give contradictory "rules" (e.g. text helps vs. text costs ~19% views in a 1of10 analysis reported second-hand). None of it is peer-reviewed or Shorts-specific, and none gives a measured Shorts thumbnail effect. A Search Engine Land piece reported that common creative rules barely separate top channels from the rest (page returned 403; seen only via search snippet).

### 3.4 What I could not verify

- Any measured effect of Shorts thumbnails specifically (none found anywhere).
- The share of Shorts views from non-feed surfaces (no published number).
- Effect sizes in Cui et al. 2024 and Koh & Cui 2022 (paywalled).
- The exact official TikTok cover text, and whether TikTok's profile grid crops to 3:4 or 1:1.
- Whether "all users" (not only YPP) can now upload Shorts thumbnails: the Help page says "if your account is verified", a press report says all users; YouTube's own July post says YPP first.

## 4. Recommendation for Viral Studio

1. **Do it, cheaply.** A custom cover cannot hurt the feed (it is not shown there) and helps on the surfaces where a curiosity channel gets discovered by topic: search and the channel grid. Cost is one extra frame from the renderer.
2. **What kind**: a **dedicated cover frame rendered by the same scene code**, not a separately designed image and not a paid/AI tool. Content: the hero subject of the video (the octopus in its shells, the pigeons in the horn) large and centred, plus 2-4 big Spanish words that state the curiosity truthfully (e.g. "Un pulpo con casa"), high contrast, readable at ~120 px wide. Keep everything in the central area so a 1:1 or 3:4 crop (TikTok grid) still works. Truthful, because YouTube optimises watch time, not clicks, and our facts rule applies to the cover text too.
3. **Pipeline**: add a pure-function cover scene `cover(t=0)` (or a chosen `t_cover` from the script) and export `cover.png` at **1080x1920** (9:16). A 1280x720 export is **not needed**: Shorts thumbnails are 9:16 and the API centre-crops to 9:16 anyway. PNG/JPEG under 50 MB is fine.
4. **YouTube upload**: after `videos.insert`, wait until processing is done, then call `thumbnails.set` with `cover.png`. No new OAuth scope (`youtube.upload` suffices). Prerequisite: the channel must be phone-verified (https://www.youtube.com/verify); otherwise expect 403 `forbidden`, which should be logged and ignored, not fail the upload. Respect the 429 rate limit.
5. **TikTok**: the API (and our Buffer path) only takes a frame offset. To get the same cover there, make the cover frame part of the video: e.g. the first frame(s) or the frame at 1.5 s already used by `thumbnailOffset`, designed so it also works as a hook frame. Do not add a static title card that delays the hook; better to choose a hook frame that is already readable as a cover.
6. **Measure, then decide more**: after ~10 Shorts, check YouTube Analytics traffic sources. If search + channel + browse are a small share (likely), stop at this hygiene level. If they are large, consider more effort on cover text.

Evidence strength: platform mechanics (where thumbnails show, API support, scope, Test & Compare excludes Shorts) = **strong, official**. Thumbnail features increasing views = **moderate, peer-reviewed but observational and long-form only**. Any Shorts-specific uplift = **no evidence found**.

## Sources

Official YouTube / Google
- https://support.google.com/youtube/answer/72431?hl=en
- https://support.google.com/youtube/answer/72431?hl=en&co=GENIE.Platform%3DAndroid
- https://support.google.com/youtube/answer/9890437?hl=en
- https://support.google.com/youtube/answer/13861714?hl=en
- https://developers.google.com/youtube/data/reference/rest/v3/thumbnails/set
- https://developers.google.com/youtube/v3/docs/thumbnails/set
- https://developers.google.com/youtube/v3/docs/thumbnails
- https://developers.google.com/youtube/v3/docs/errors
- https://developers.google.com/youtube/v3/revision_history
- https://blog.youtube/news-and-events/youtube-studio-custom-thumbnail-updates/
- https://blog.youtube/creator-and-artist-stories/renes-top-five-july-25-2024/

Official TikTok
- https://developers.tiktok.com/doc/content-posting-api-reference-direct-post
- https://www.tiktok.com/support/faq_detail?id=7636670084584479253 (not readable)

Peer-reviewed
- https://ideas.repec.org/a/eee/jbrese/v183y2024ics0148296324003539.html (Cui et al. 2024, doi:10.1016/j.jbusres.2024.114849)
- Koh & Cui 2022, Decision Support Systems 160 (full text not read)

Press and practitioner
- https://techcrunch.com/2023/08/25/youtube-demystifies-the-shorts-algorithm-views-and-answers-other-creator-questions/
- https://www.socialmediatoday.com/news/youtube-adds-more-thumb-frame-editing-options-for-shorts/726120/
- https://www.socialmediatoday.com/news/youtube-enables-custom-shorts-thumbnails/
- https://www.tubefilter.com/2026/07/24/youtube-shorts-custom-thumbnails-neal-mohan-feature-update/amp/
- https://vidiq.com/blog/post/youtube-shorts-custom-thumbnails/
