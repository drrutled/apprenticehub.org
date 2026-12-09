// Photo credits page, linked from the footer.
function renderCredits(root) {
  root.innerHTML = `
    <section class="privacy-page" aria-labelledby="credits-title">
      <p class="eyebrow">Photo credits</p>
      <h1 id="credits-title" tabindex="-1">Photo credits</h1>
      <section class="privacy-block">
        <p>Apprentices and instructors at Skills Canada and University of the Fraser Valley trades events in B.C. Photos by University of the Fraser Valley, licensed under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, cropped:</p>
        <ul class="credits-list">
          <li><a href="https://commons.wikimedia.org/wiki/File:Skills_Canada_2018_Trades_competition_(41094735874).jpg">Skills Canada 2018 trades competition</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Try_A_Trade_-_Skills_Canada_TTC-47_(24876709523).jpg">Try A Trade, Skills Canada</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:Chinese_wood_frame_students_(14724203947).jpg">Wood frame students</a></li>
          <li><a href="https://commons.wikimedia.org/wiki/File:05-06-13_plumbing_1_(8714966981).jpg">Plumbing training</a></li>
        </ul>
      </section>
      <section class="privacy-block">
        <p>Tool photos are from Wikimedia Commons. Each photo's credit appears under it in the Name that tool game.</p>
      </section>
    </section>`;
}

// Privacy and disclaimers page. Linked from the site footer.
function renderPrivacy(root) {
  root.innerHTML = `
    <section class="privacy-page" aria-labelledby="privacy-title">
      <p class="eyebrow">Privacy and disclaimers</p>
      <h1 id="privacy-title" tabindex="-1">Privacy and disclaimers</h1>

      <section class="privacy-block" aria-labelledby="privacy-data-title">
        <h2 id="privacy-data-title">Your privacy</h2>
        <p>ApprenticeHub doesn't need an account to read guides, take practice tests, or use the quizzes and games. Your last-viewed trade, practice test scores, learning path progress, roadmap ticks and daily review answers stay in your own browser and are not sent to us. Clearing browser data removes them.</p>
        <p>If you create a community forum account, we store your email address, a display name you choose, and the posts, replies, listings, photos, and reports you submit. Your display name and posts are public. Your email is not shown to other members. Accounts and content are stored with Supabase, a third-party service. Before a post, reply, or display name is saved, its text is sent to an automated moderation service (OpenAI) to check for harmful content; flagged text is rejected and not stored.</p>
        <p>We use GoatCounter, a third-party, cookie-free analytics service, to count visits to broad page categories. We don't send page queries, forum identifiers, quiz results or recovery details in the page names. Counts may be incomplete when analytics is blocked or a URL has a query string.</p>
        <p>To request removal of your account or content, email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
      </section>

      <section class="privacy-block" aria-labelledby="privacy-disclaimer-title">
        <h2 id="privacy-disclaimer-title">Disclaimers</h2>
        <dl class="privacy-list">
          <dt>Study aids, not official exams</dt>
          <dd>Practice questions, flashcards, myth or fact decks, and learning paths are original study aids. They are not official Red Seal exam questions and cannot guarantee a pass. Later levels use later-year topics, and difficulty varies.</dd>
          <dt>Not safety or professional advice</dt>
          <dd>Content here is informal and for learning. It is not official safety guidance or professional, legal, or safety advice. Follow your employer's procedures, local codes, and your journeyperson's direction.</dd>
          <dt>Reference figures</dt>
          <dd>Always confirm values against your drawings, specifications, manufacturer data, and local codes.</dd>
          <dt>Apprenticeship rules vary</dt>
          <dd>Length, training hours, registration, certification, and funding differ by province and territory. Rules change. Confirm current requirements with your local apprenticeship authority before you plan.</dd>
          <dt>Where our figures come from</dt>
          <dd>Certification, compulsory status and Red Seal details come from the Red Seal trade table. Training hours come from the Ellis Chart and Job Bank. Hours and levels can change, so confirm with the authority.</dd>
          <dt>Programs and funding</dt>
          <dd>Grants, loans, bonuses and eligibility can change, and deadlines apply. Check the official program pages before you apply.</dd>
          <dt>Links to other sites</dt>
          <dd>External sites and videos are maintained by their owners. We have not reviewed every video or episode, and links don't mean we endorse them.</dd>
          <dt>Starting point, not a test</dt>
          <dd>The trade quiz is a starting point. Read the guide, watch the videos and talk to people in the trade before you choose.</dd>
          <dt>Tool recommendations</dt>
          <dd>Tool lists are informational, not purchase requirements. Ask your employer or school what they supply. Amazon search links are affiliate links when a tracking ID is configured; the disclosure appears beside the links. ${window.hasAmazonAssociateTag() ? "As an Amazon Associate, ApprenticeHub may earn from qualifying purchases at no extra cost to you. Affiliate proceeds help pay for hosting, site improvements, and attending future trade events." : "Amazon search links are not affiliate links until a tracking ID is configured."}</dd>
        </dl>
      </section>

      <section class="privacy-block" aria-labelledby="privacy-feedback-title">
        <h2 id="privacy-feedback-title">Spot a mistake?</h2>
        <p>Tell us about a mistake, a broken link, or something missing. <a href="mailto:${CONTACT_EMAIL}?subject=ApprenticeHub%20feedback">Email ${CONTACT_EMAIL}</a>.</p>
      </section>
    </section>`;
}
