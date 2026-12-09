const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { buildWageData } = require("./scripts/build-wage-data.js");

const context = vm.createContext({ escapeHtml: (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") });
vm.runInContext(fs.readFileSync(`${__dirname}/jobs-wages.js`, "utf8"), context);
const { jobBankId, jobsWagesLinks, renderJobsWages } = context;

const welder = { id: "welder", name: "Welder", jobSearch: "welder apprentice", durationUrl: "https://www.jobbank.gc.ca/marketreport/requirements/23242/ca" };

test("links use the Job Bank occupation id and the chosen province", () => {
  assert.equal(jobBankId(welder), "23242");
  const links = jobsWagesLinks(welder, "British Columbia");
  assert.match(links.openings, /searchstring=welder%20apprentice&locationstring=British%20Columbia/);
  assert.match(links.wages, /wages-occupation\/23242\/ca$/);
});

test("without wage data the panel shows links and no invented numbers", () => {
  const html = renderJobsWages(welder, "Ontario", { asOf: "", trades: {} });
  assert.match(html, /Openings in Ontario/);
  assert.doesNotMatch(html, /\$\d/);
});

test("wage data shows the provincial median, falling back to Canada", () => {
  const data = { asOf: "2025", trades: { welder: { Canada: { low: 22, median: 32, high: 44 }, Alberta: { low: 25, median: 36.5, high: 50 } } } };
  assert.match(renderJobsWages(welder, "Alberta", data), /Alberta[\s\S]*\$36\.50\/hr/);
  assert.match(renderJobsWages(welder, "Ontario", data), /Canada[\s\S]*\$32\.00\/hr/);
  assert.match(renderJobsWages(welder, "Alberta", data), /Median occupation wage/);
  assert.doesNotMatch(renderJobsWages(welder, "Alberta", data), /Journeyperson wage|earn more each year/);
});

test("the wage builder maps NOC rows to trades and reports trades with no data", () => {
  const csv = "NOC_CNP,NOC_Title,Prov,Low_Wage,Median_Wage,High_Wage\n\"72106\",\"Welders, and related\",ON,24,33.5,45\n72106,Welders,Canada,22,32,44\n72200,Electricians,ON,0,0,0\n";
  const { data, missing } = buildWageData(csv, { welder: "72106", electrician: "72200" }, "2025");
  assert.equal(data.trades.welder.Ontario.median, 33.5);
  assert.equal(data.trades.welder.Canada.high, 44);
  assert.deepEqual(Array.from(missing), ["electrician"]);
});
