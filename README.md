# ApprenticeHub.org

A Canada-wide skilled-trades resource directory, with a full guide for every Red Seal trade listed.

## What is live

- A searchable directory of Red Seal trades, including full guides for Sheet Metal Worker, Plumbing, Electrician, and 51 more trades. Each guide has the same tabs: roadmap, buying tools, videos and audio, practice tests, reference, flashcards, progress, jobs, and a forum.
- Province and territory selector with links to official apprenticeship information.
- Starter tool checklists, trade overviews, union resources, Job Bank searches, and federal funding links.
- Responsive layout with no framework; the optional community features load the Supabase client.

Apprenticeship requirements, training length, funding, and certification can vary by jurisdiction. The guides link to official sources and avoid presenting one national duration as universal. Tool lists are informational, not purchase requirements. Each guide includes learning resources and an optional community forum with a buy/sell board that supports listing photos.

Forum discussions and buy/sell listings appear only in the trade where they were posted. They are public and can be read without an account.

On phones, the guide section menu stays available while scrolling. The directory's clear-filters button resets both the search and trade category, and changing the province does not reset an in-progress practice test or forum form.

## Updating the site

- `index.html` contains the page structure.
- `styles.css` contains the design and responsive layout.
- `app.js` contains the trade guide content, search/filter behavior, and resource links.
- `favicon.svg` is the ApprenticeHub logo used for the browser bookmark icon.
- `CONTACT_EMAIL` near the top of `app.js` controls the contact address in the footer, forum, and privacy page.

Trade guides live in `trades/<id>.js` and call `registerTrade({...})` from `trade-common.js`; add a script tag in `index.html` for each new file. Registering a trade also removes its title from `upcomingTrades`. Links in the newer guides are YouTube searches and organization home pages, so please spot-check them, and have a journeyperson review practice questions and reference figures before relying on them. Verify new resource links and jurisdiction-specific details with official sources before publishing.

## Publish

GitHub Pages publishes the `main` branch from the repository root. The custom domain is configured as `apprenticehub.org`; domain DNS is managed through Namecheap.

## Community forum setup (Supabase)

1. Create a free project at supabase.com.
2. Run `supabase/schema.sql` in the SQL editor.
3. Put the project URL and anon key in `forum-config.js` (the anon key is public by design; row level security protects data).
4. Enable email sign-in in Authentication settings, and set `https://apprenticehub.org/` as the site URL. Password reset emails return users to this URL.
5. After signing up on the site, add your user id to the `admins` table to moderate (see the end of the schema file).
