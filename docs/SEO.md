# Search and AI plan

Audit and plan from December 30, 2026, before the move to growpaintball.org. Rules for writing are in [DESIGN.md](DESIGN.md).

## In short

- **The site is technically strong.** Pages are plain HTML, fast, accessible and readable without scripts.
- **The words weren't matching what people search for.** Titles such as "Play" and "Support" said nothing about paintball. They now do.
- **Compete on trust, not size.** Large directories already list hundreds or thousands of fields. Few pages answer "where can I donate paintball gear?", and a neutral, checked answer to "is this safe for my kid?" would stand out.
- **What holds the site back now is content only people can supply:** approved wording, real fields, and who runs Grow Paintball.

## What the evidence is

- Our own pages, read and measured on this date.
- 13 related sites, read the same way a crawler would (one page or section each).
- Google's autocomplete suggestions for 30 starting phrases. They show the words people type, **not how often**. No search volumes were available, so nothing here claims any.
- Official documents from Google, OpenAI, Anthropic, Perplexity and llmstxt.org, linked below.

There is no ranking or traffic data yet, because the site has never been listed in search.

## Audit

| Area | Found | Now |
| --- | --- | --- |
| Titles and descriptions | "Play", "Support", "Fields": unique, but no topic | Each names its topic and the question it answers |
| Main headings | "Your first day", "Pass on your gear" | "Your first day of paintball", "Donate used paintball gear" |
| Questions people search | Two of the main ones answered, in general terms | Ten answered on Play, two of them on Home too |
| Who is behind the site | Not stated for machines | Organization and website data on the home page |
| `robots.txt` | Missing | Added; takes effect on the new domain |
| Search listing | One hand-set `noindex` on everything | Automatic: listed only on growpaintball.org, and only once a page and everything on it is approved |
| Sitemap | Listed samples and empty legal pages | Lists approved pages only |
| Share picture | Unrelated props, including one the art bible rules out | The logo, except Play and Fields |
| Photos of children | Open to image search and training crawlers | Crawlers asked to skip those files |
| Speed and access | Already excellent (see [LAUNCH.md](LAUNCH.md)) | Unchanged |

**Still weak**

- The About page names the founder, but not where the group is based or how to reach a person. People and AI answers both look for that.
- Privacy and Terms are empty.
- Fields are samples. Field pages will be the largest source of local searches once they are real.
- No links from other sites yet, and no social profiles listed.

## Others in this space

| Site | What it is | What it does well | Where there is room |
| --- | --- | --- | --- |
| [Respect Paintball](https://www.respectpaintball.com/) | Closest match: used gear for new and youth players, a field finder, a learning section | A clear gear program with strict tank rules, 444 fields, and a thorough first-timer guide with a checklist and word list | Links without `www` all land on its home page. Its guide speaks to players more than parents, and doesn't cover kids' ages in depth |
| [PaintballAtlas](https://paintballatlas.com/) | Directory claiming 34,252 US places | State and city pages, `llms.txt`, questions | Built for size; we can say who visited a field and what they checked |
| [Paintballer.co](https://paintballer.co/where-to-play/) | Directory of 660+ fields plus many guides | Answers nearly every beginner question | Broad coverage; ours can focus on parents and first days |
| [Lone Wolf Paintball](https://www.lonewolfpaintball.com/blogs/news/at-what-age-can-kids-start-playing-paintball-a-complete-guide-for-parents) | Shop with a long parents' guide | Depth (about 2,700 words) | It is a shop's blog; ours can be independent |
| [NXL](https://www.nxlpaintball.com/how-to-grow-paintball) | Tournament league with a "Grow paintball" page | Well known | Speaks to players and fields, not parents; no page description |
| [Influence PB](https://influencepb.com/), [Paint Balls Over Bullets](https://paintballsoverbullets.org/), [Arkansas Youth Paintball](https://aryouthpaintball.wixsite.com/website) | Local youth programs | Real kids, real events | They serve their own area. Possible partners, not rivals |
| [Leveling the Playing Field](https://www.levelingtheplayingfield.org/ways-to-help/gear4good/) | General sports gear donation | Trust and proof | Not about paintball |

**What we took from Respect Paintball.** Its guide answers what to bring, coming alone and what the words mean, so Play now does too, in our own words. It also has an About page and a way to volunteer. Three more ideas need a decision first:

- **Written gear rules.** It never takes CO2 tanks, and takes compressed-air tanks only when empty, in date and photographed. Ours says "ask first".
- **Facts before listing.** It leaves unknown field details blank instead of guessing. Do the same when real fields are added.
- **A checklist to print** for the first day.

**The name.** "Grow Paintball" is also the title of the NXL page, and [Grow The Sport Paintball](https://growthesport-paintball.com/) is a clothing brand. Use the full name and logo everywhere so search engines learn who is who.

## Keywords

One main topic per page, so our own pages don't compete with each other.

| Page | Main topic | Also answers | Difficulty (our judgment) |
| --- | --- | --- | --- |
| Play | first time playing paintball, what to expect | what to wear to paintball, does paintball hurt, is paintball safe for kids, low-impact paintball, paintball referee hand signals, woodsball and speedball | Medium |
| Discover Paintball | try paintball for the first time, alone | Discover Paintball, paintball for beginners near me | Low until real days are listed; no volume seen for the name |
| Post: what to bring | what to bring to paintball | what to wear paintballing, first time paintball tips | Worth it: beginners ask this, and we can answer it well |
| Events | paintball events | scenario paintball events, youth paintball near me | High until there are real events |
| Donate | donate used paintball gear | where to donate paintball guns, what to do with old paintball gear | Low: few pages answer it |
| Fields | kid-friendly paintball field | paintball for kids near me, paintball for beginners near me | High until there are real fields |
| Support | help pay for a kid's first game | | Low demand; for people who already know us |
| Sponsors | sponsor youth paintball | | Low demand. "Paintball sponsorship" usually means players looking for a sponsor |
| About | who runs Grow Paintball, Matt Engles | The Leftovers, Maple Leaf Chiefs | Our own names |
| Home | Grow Paintball | how old do you have to be to play paintball | Our own name |

- Parents search by exact age: "is paintball safe for 8 year olds", 9, 10, 11, 12 and 13 all appear.
- Say "marker", as the design guide asks, but explain it once as "often called a paintball gun", because that is what people type.
- Don't chase "paintball near me" on its own. Directories hold it, and we can't serve it without fields.

## AI assistants and agents

What the owners of these systems say:

- Google says there is [nothing special to add](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) for its AI answers: no AI text files, no special markup, no chopping text into pieces. Good, original, readable pages are the work.
- Google [stopped showing FAQ results](https://developers.google.com/search/updates) on May 7, 2026. FAQ data on this site is harmless but won't earn a special listing.
- To appear in answers, search crawlers must be allowed: [OAI-SearchBot](https://developers.openai.com/api/docs/bots) for ChatGPT, [Claude-SearchBot](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) and [PerplexityBot](https://docs.perplexity.ai/guides/bots).

What the site does:

- **`robots.txt`** welcomes everyone, including crawlers that train AI models, because being known is the goal. To refuse training only, add groups for `GPTBot` and `ClaudeBot` with `Disallow: /`. That doesn't affect ChatGPT or Claude search.
- **`llms.txt`** is a short guide for agents, built from the same content as the pages. Google ignores it; it costs nothing to keep. It also tells agents not to present samples as fact.
- **Direct answers.** Each question's first sentence answers it, in the page's HTML.
- **Forms and buttons** have proper names, so agents that use a browser can read them as well as screen readers can.

## Moving to growpaintball.org

The domain is registered and uses Wix's name servers. Nothing is published there today. Do these in order; steps 2 to 4 belong together, because the site's links break while the address and `SITE_URL` disagree.

1. Approve pages: set `preview: false` in `src/content/pages/`, and on everything each page shows (FAQs, ways to play, fields, gear, shop items, sponsors, impact reports). Replace or delete the samples instead of approving them. A page that still shows one sample works, but stays out of search. Gear pages stay out until bidding exists. The rule is in `src/lib/content/approved.mjs`.
2. In the repository's Pages settings, set the custom domain to `growpaintball.org`. [Verify the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) for the GitHub account first, so nobody else can claim it.
3. At Wix, point the domain at GitHub using the [addresses GitHub lists](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site): `A` records for the domain and a `CNAME` for `www`. Don't touch any email (`MX`) records.
4. Change `SITE_URL` in `astro.config.mjs` to `https://growpaintball.org/` and merge.
5. When the certificate is ready, turn on "Enforce HTTPS".
6. Check that `http`, `www` and the old `kyletaylored.com/growpaintball/` address all forward to the matching new page. The preview was never listed in search, so there are no rankings to carry over.
7. Add the domain to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), and submit `https://growpaintball.org/sitemap-index.xml`. In Search Console, check that the site is included in generative AI features.
8. If the domain ever goes through Cloudflare, check its AI crawler settings: they can block AI crawlers whatever `robots.txt` says. Cloudflare currently adds a Google tag to pages on kyletaylored.com; decide on purpose whether the new domain should have one, and cover it in Privacy.

To try the launch version locally: `SITE_URL=https://growpaintball.org/ npm run build`.

## Next, by value

1. **Finish the About page.** Add a photo, the place, a contact address and why Matt started it, in his words. Add social profiles to `site_settings/main.json`; they are added to the site's data automatically.
2. **List real fields, starting with one region.** Ten that someone has visited beat hundreds copied from a map. Say what was checked, and when. Each field page is built to be found for "paintball in [city]".
3. **Open gear donations.** It is the least crowded topic here, but a page that says "not open yet" won't hold a visitor.
4. **Write a parents' guide by age** ("Is paintball right for an 8-year-old?"), reviewed by a field operator. One good guide, not one thin page per age.
5. **Ask for links** from fields we list, sponsors, The Leftovers and local youth programs.
6. **Publish real first-day stories and results.** They can't be copied, and they are what AI answers and journalists quote.

Check Search Console a month after launch, and rewrite this keyword table from real searches.
