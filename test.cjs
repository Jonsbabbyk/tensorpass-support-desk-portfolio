const assert = require("node:assert/strict");
const data = require("./data.js");
const {summarize,searchArticles,simulateSearch} = require("./app.js");
assert.equal(data.cases.length,5);
assert.equal(new Set(data.cases.map(c=>c.id)).size,5);
for (const c of data.cases) {
  assert.ok(c.reply.length > 30);
  assert.ok(data.sources[c.source]);
}
assert.equal(summarize(data.monthly).total,40);
assert.equal(summarize(data.monthly).ranked[0].topic,"Usage & plans");
assert.equal(summarize([]).total,0);
assert.equal(searchArticles(data.articles,"providers").length,1);
assert.equal(searchArticles(data.articles,"").length,5);
assert.deepEqual(simulateSearch(["Platforms",""])[1],[]);
assert.deepEqual(simulateSearch(["Platforms",""],true)[1],["Platforms","Plans","Providers"]);
console.log("All support desk tests passed.");
