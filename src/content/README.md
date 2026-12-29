# Content

One folder per content type, one JSON file per entry; the file name is the slug.
The shape of each type is in `src/lib/content/schemas.ts`, and the build fails if an entry doesn't match.

Forms are defined in `src/lib/submit.ts`, not here.

Every entry except the site settings is a sample or a draft, marked `"preview": true`. Replace them
with approved content before launch. Only `src/lib/content/` reads these files.
