# Content

One folder per content type, one JSON file per entry; the file name is the slug.
The shape of each type is in `src/lib/content/schemas.ts`, and the build fails if an entry doesn't match.

An event's `field` is the file name of an approved field; the build fails if there isn't one. Times are the field's
local time. Past events hide themselves, so old files can stay.

Post text (`body`) and event `details` are rich text in the shape that EmDash's editor saves. The easiest way to write
one by hand is to copy `posts/sample-every-style.json`, which uses everything. Every `_key` on a page must be different.

Forms are defined in `src/lib/submit.ts`, not here.

The site uses `site_settings/main.json`. `sample-alternate.json` is a sample that nothing reads.

Every entry except `site_settings/main.json` is a sample or a draft, marked `"preview": true`. Replace them
with approved content before launch. Only `src/lib/content/` reads these files.
