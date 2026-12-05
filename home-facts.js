// Myth or fact cards for the homepage. Each answer links to an official source.
const homeFacts = [
  { statement: "You need a university degree before you can train in a skilled trade.", isFact: false, explain: "Most trades ask for high school or an entrance test. You then train on the job, with school in short blocks.", source: "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices.html", sourceLabel: "Government of Canada: apprenticeship" },
  { statement: "Apprentices are paid while they learn on the job.", isFact: true, explain: "An apprentice is an employee. Most training happens on the job, and those hours are paid.", source: "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices.html", sourceLabel: "Government of Canada: apprenticeship" },
  { statement: "Every trade takes exactly four years to finish.", isFact: false, explain: "Length varies by trade and by province or territory. Check the rules where you plan to work.", source: "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/provinces-territories.html", sourceLabel: "Provinces and territories" },
  { statement: "Red Seal certification is recognized across Canada for the trades that participate.", isFact: true, explain: "Red Seal is a national standard. Participating trades can work in any province or territory with their Red Seal endorsement.", source: "https://red-seal.ca/eng/welcome.shtml", sourceLabel: "Red Seal Program" },
  { statement: "You have to pay for all your training yourself.", isFact: false, explain: "Federal and provincial support exists, including the Apprenticeship Loan for living costs during in-school training.", source: "https://www.canada.ca/en/services/jobs/training/support-skilled-trades-apprentices/loan.html", sourceLabel: "Apprenticeship Loan" },
  { statement: "Trades work is only for people who don't like school.", isFact: false, explain: "Most trades use math, reading drawings, and careful problem-solving every day. The school part is practical, not a test of who you are.", source: "https://red-seal.ca/eng/welcome.shtml", sourceLabel: "Red Seal Program" }
];

function renderHomeFact(root, index) {
  const fact = homeFacts[index % homeFacts.length];
  root.innerHTML = `
    <p class="eyebrow">Myth or fact?</p>
    <p class="home-fact-statement">${escapeHtml(fact.statement)}</p>
    <div class="home-fact-choices" role="group" aria-label="Is this a myth or a fact?">
      <button type="button" class="home-fact-choice" data-answer="myth">Myth</button>
      <button type="button" class="home-fact-choice" data-answer="fact">Fact</button>
    </div>
    <p class="home-fact-result" role="status" aria-live="polite"></p>
    <button type="button" class="home-fact-next" data-action="next" hidden>Next statement <span aria-hidden="true">→</span></button>`;
}

function bindHomeFacts(root, startIndex = 0) {
  let index = startIndex;
  renderHomeFact(root, index);
  root.addEventListener("click", (event) => {
    const target = event.target && event.target.closest && event.target.closest("[data-answer], [data-action]");
    if (!target) return;
    if (target.dataset.action === "next") {
      index = (index + 1) % homeFacts.length;
      renderHomeFact(root, index);
      return;
    }
    const fact = homeFacts[index];
    const guessedFact = target.dataset.answer === "fact";
    const correct = guessedFact === fact.isFact;
    root.querySelectorAll("[data-answer]").forEach((button) => { button.disabled = true; });
    root.querySelector(".home-fact-result").innerHTML = `<strong>${correct ? "Correct." : "Not quite."}</strong> ${escapeHtml(fact.explain)} <a href="${fact.source}" target="_blank" rel="noopener noreferrer">${escapeHtml(fact.sourceLabel)} ↗</a>`;
    root.querySelector("[data-action='next']").hidden = false;
  });
}
