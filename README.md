# ApprenticeHub.org

A Canada-wide skilled-trades resource directory, with a full guide for every Red Seal trade listed.

## What is live

- "Swipe the trades" (`#swipe`): a full-screen, one-trade-per-screen feed with quick facts, a day-one question, and save/share.
- "Myth or fact?" (`#myths/{trade}`): 10 true/false cards per trade from its practice bank (Levels 1 to 4, half the answers fake), with a score by level. A general "Starting a trade in Canada" deck too.
- "Name that tool" (`#tools/{trade}`): 10 real tool photos. Name each one from look-alike options, then answer a pro question about using it. Photos are from Wikimedia Commons, credited under each image (`images/tools/`, credits in `tools.js`).
- A searchable directory of Red Seal trades, including full guides for Sheet Metal Worker, Plumbing, Electrician, and 51 more trades. Each guide has the same tabs: roadmap, buying tools, videos and audio, practice tests, reference, flashcards, progress, and jobs.
- "Find your trade in 60 seconds" quiz (`#quiz`, `quiz.js`): six one-tap questions, a fun trade type (for example "The Power Puzzler"), a top match plus two others, and a share button. To tune results, edit `quizQuestions` option tags or `quizTradeTags`, then run `node --test`.
- Province and territory selector with links to official apprenticeship information.
- Flashcards (cards plus glossary terms) with "Got it" / "Still learning", saved per trade in the browser, and a Start over option.
- "Explore" (`#explore`, `explore.js`): seven interest-based trade families (for example "Power and controls"), each with who it suits, a day on the job, every trade in the family, and a 10-second "try it" question. To change a family, edit `exploreFamilies`. Each trade must belong to exactly one family; `explore.test.js` checks this.
- Homepage "Myth or fact?" card (`home-facts.js`): statements with a short explanation and an official source. Add or edit items in `homeFacts`; every source must be an https link.
- Friend challenge (`#challenge`, `challenge.js`): five Year 1 questions picked from a numeric seed, so `#challenge/{seed}/{friendScore}` gives a friend the same round. Shares a story-sized score card.
- "What could I earn?" (`#pay`, `pay.js`): a slider of apprentice pay by year, estimated as a share of the journeyperson wage. Estimates only; link to Job Bank for real wages.
- Community board (`#community`, `stories.js`): choose a trade to read existing discussions from the Supabase forum. Posting stays read-only until `moderation: true` is set in `forum-config.js`.
- Trade profile (`#profile`, `profile.js`): recap of quiz type, saved trades and best challenge score, stored only in the browser, with a share card.
- "How to start" plan (`#plan/{trade}`, `plan.js`): a checklist built from the trade and the selected province's apprenticeship office and safety links. Ticks are saved in the browser.
- Trade finder (`trade-finder.js`): the search box in the hero lists matching trades as you type; Enter opens the best match.
- "Jobs and pay" panel on each trade guide (`jobs-wages.js`): live Job Bank links for the chosen province, plus real median wages once `wage-data.js` is generated. Run `node scripts/build-wage-data.js wages.csv 2025` with the Job Bank wages open-data CSV; trades are matched through `data/trade-noc.json`. Trades without a NOC code show links only.
- "Get hired" (`#hired`, `hired.js`): resume checklist, an employer script, where to look, and funding links. It quotes no grant amounts or deadlines; links go to official sources.
- Entry test practice (`#entrance`, `entrance.js`): 12 general math, measurement, mechanical and reading questions with explanations. Not an official test.
- Starter tool checklists, trade overviews, union resources, Job Bank searches, and federal funding links.
- Responsive layout with no framework; the optional community features load the Supabase client.

On phones, the homepage uses a compact navigation, shorter cards and larger tap targets while keeping the full trade content available.

The high-school starting section (`#school`) suggests ways to explore, speak with a school counsellor and check provincial or territorial apprenticeship and safety requirements.

The directory shows trades in batches; search and trade-type filters still apply to the full directory. The default first six are selected guides representing popular apprenticeship trade groups in the [Statistics Canada apprenticeship dashboard](https://www150.statcan.gc.ca/n1/pub/71-607-x/71-607-x2020016-eng.htm), not a ranking of individual trades. Each trade guide shows all section tabs, and its overview highlights common next steps.

Apprenticeship requirements, training length, funding, and certification can vary by jurisdiction. The guides link to official sources and avoid presenting one national duration as universal. Tool lists are informational, not purchase requirements. Each guide includes learning resources.

The community board links to trade-specific discussions; the buy and sell forum remains hidden from the board and trade guides.

The home page offers a shortcut to the last trade viewed on the same browser and device. It is stored locally when browser storage is available and is removed when browser data is cleared.

The homepage is kept short: hero and trade search, a high-school note, the trade directory, "Starting a trade in 3 steps", trade of the day, a "More to explore" grid of links to the quizzes and tools, a tap-to-open "Straight answers" FAQ (with the glossary), and About. To add a homepage link, add a `<a class="more-tile">` to the "More to explore" grid instead of a new section. `home-quiz.js` and `would-you-rather.js` are no longer loaded on the homepage.

Each trade guide has a matching game using that trade's glossary. Each round is four pairs, and finishing a round starts a new set of terms. There is no score or streak, so it stays a study aid.

The learning path uses each trade's existing year-grouped practice questions: beginner (year 1), intermediate (years 2–3), and journeyperson prep (year 4). Learners can choose or replay any stage; getting at least four of five questions right marks it complete. Learners advance when ready and can review answers after each round. Answers include the existing explanation, related glossary entries when terms match, and a link to the trade reference. Progress is saved on the current device in browser storage when available. Groupings are approximate, not official exam content or a guarantee of passing.

After submitting a year test or mock exam, learners can review missed and unanswered questions with their selection, the correct answer, the existing explanation, and related glossary context when available. Plumbing questions in all years and Construction Electrician year 1 questions also have explanations for each incorrect choice. Other questions do not yet necessarily explain why each individual incorrect option is wrong.

## Updating the site

- `index.html` contains the page structure.
- `styles.css` contains the design and responsive layout.
- `app.js` contains the trade guide content, search/filter behavior, and resource links.
- `feature-loader.js` lists the scripts for pages other than the homepage (quiz, pay, swipe, community, trade guide extras and so on). They load when one of those pages opens, or in the background once the homepage has loaded, so the first visit downloads less. Add a new page's script there (not in `index.html`) and bump its `?v=` there when it changes.
- The homepage photo is served as `images/people/electrician.webp` on larger screens, and phones (where it is hidden) skip it. If you replace `electrician.jpg`, regenerate the WebP too, for example `cwebp -q 78 electrician.jpg -o electrician.webp`.
- `favicon.svg` is the ApprenticeHub logo used for the browser bookmark icon.
- `CONTACT_EMAIL` near the top of `app.js` controls the contact address in the footer, forum, and privacy page.
- `affiliate-config.js` controls Amazon Associates Canada tracking. `APPRENTICEHUB_AMAZON_TAG` is the tracking ID. Tagged links appear beside starter-tool lists, in buying-tools guides and in the sitewide "Shop Amazon.ca" link; each has an affiliate disclosure. Run `node scripts/build-guide-pages.js` after changing the tag to refresh standalone guide pages.
- The homepage "See yourself in the trades" cards use photos in `images/people/` (800×600 JPEG, 4:3). They are CC BY 2.0 photos by the University of the Fraser Valley from Wikimedia Commons, so keep the credit line under the cards if you keep the photos. To swap one, replace the file or the `<img class="people-photo">` `src` and `alt`, and update the credit. Only use photos you have the rights to. A card can also use `<span class="people-photo" data-trade-icon="TRADE_ID"></span>` to show the trade icon instead.
- The About section in `index.html` uses neutral copy. Add the team's own story there when you have one.

Trade guides live in `trades/<id>.js` and call `registerTrade({...})` from `trade-common.js`; add a script tag in `index.html` for each new file. Registering a trade also removes its title from `upcomingTrades`. Links in the newer guides are YouTube searches and organization home pages, so please spot-check them, and have a journeyperson review practice questions and reference figures before relying on them. Verify new resource links and jurisdiction-specific details with official sources before publishing.

After adding or changing a trade, run `node scripts/build-guide-pages.js`. It writes `guides/<id>.html` (crawlable pages for search engines), `sitemap.xml` and `robots.txt`. Commit the regenerated files.

## Visitor counts

Sign in to [the GoatCounter dashboard](https://drrutled.goatcounter.com/) with the site account to see visits and page categories. `analytics.js` uses the site code `drrutled`; leave it empty to disable counting. The home page, interactive route types (such as `/quiz`, `/trade`, and `/community`), and standalone guide pages (`/guides`) are counted as broad categories. Home-page anchors and switches within the same category do not add another count; individual trades and guide pages are not separated. No raw hash, query, forum ID, challenge score, or recovery information is used in page names; pages with query strings are not counted because GoatCounter's client includes the query automatically. No referrer is supplied in the pageview parameters; browsers may send the site's origin in request headers. Blockers, disabled JavaScript, and filtered local or bot traffic can make counts incomplete. Counts show visits, not purchases or revenue.

## Publish

GitHub Pages publishes the `main` branch from the repository root. The custom domain is configured as `apprenticehub.org`; domain DNS is managed through Namecheap. Run `node --test` before merging; the GitHub Actions workflow in `.github/workflows/test.yml` runs it on every pull request.

## Community forum setup (Supabase)

1. Create a free project at supabase.com.
2. Run `supabase/schema.sql` in the SQL editor.
3. Put the project URL and anon key in `forum-config.js` (the anon key is public by design; row level security protects data).
4. Enable email sign-in in Authentication settings, and set `https://apprenticehub.org/` as the site URL. Password reset emails return users to this URL.
5. After signing up on the site, add your user id to the `admins` table to moderate (see the end of the schema file).

### Automatic moderation

Posts, replies and display names are checked by the `moderate-submit` Supabase edge function (`supabase/functions/moderate-submit`) before they are saved. It blocks emails, phone numbers, link spam and rate-limited users, then sends the text to the OpenAI moderation API; flagged text is rejected and never stored. If moderation is unavailable, posting is refused.

1. Create an OpenAI API key (platform.openai.com; the moderation API is free).
2. With the Supabase CLI: `supabase login`, `supabase link --project-ref rsgnloonkhmanydhyqwk`, `supabase secrets set OPENAI_API_KEY=...`, `supabase functions deploy moderate-submit`.
3. Run `supabase/moderation.sql` in the SQL editor. This stops members writing to the database directly.
4. Set `moderation: true` in `forum-config.js` and push.

## Trade identity, trust and comparison

Each trade guide shows an at-a-glance summary, and ends with a study-aid notice, official-source links and a "Spot a mistake or have a suggestion? Tell us" email link. The home page shortcut returns to the last guide section viewed on this browser. `#compare` shows two trades side by side, and the roadmap section has a print-friendly study plan.

Practice tests include a Daily review: questions are tracked per trade in this browser (local storage), missed questions return immediately and correct ones return after 1, 3, 7, 14 and 30 days.

Guide overviews show a province panel. Certification, compulsory status, apprenticeship availability, Red Seal endorsement and provincial trade names come from `province-data.js`, generated from the Red Seal trade table. Training hours are not included because that table does not list them.
