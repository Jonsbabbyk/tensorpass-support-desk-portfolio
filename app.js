(() => {
  const data = typeof module !== "undefined" && module.exports ? require("./data.js") : SUPPORT_DATA;
  function summarize(rows) {
    const total = rows.reduce((n, r) => n + r.count, 0);
    return { total, ranked: [...rows].sort((a,b) => b.count - a.count)
      .map(r => ({...r, percent: total ? Math.round(r.count / total * 100) : 0})) };
  }
  function searchArticles(articles, query) {
    const q = query.trim().toLowerCase();
    return articles.filter(a => [a.title,a.topic,a.body].join(" ").toLowerCase().includes(q));
  }
  function simulateSearch(queries, fixed = false) {
    let searched = false;
    return queries.map(q => {
      if (q === "") return searched && !fixed ? [] : ["Platforms","Plans","Providers"];
      searched = true;
      return ["Platforms","Plans","Providers"].filter(x => x.toLowerCase().includes(q.toLowerCase()));
    });
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {summarize,searchArticles,simulateSearch};
  if (typeof document === "undefined") return;
  const content = document.getElementById("content");
  const notice = document.getElementById("notice");
  const storage = "support-desk-portfolio-v1";
  let state = { drafts:{}, prepared:{}, articleDrafts:{}, statusDraft:"", handoffDraft:"" };
  try { state = {...state, ...JSON.parse(localStorage.getItem(storage) || "{}")}; } catch {}
  let page = "inbox", selected = data.cases[0].id, query = "", fixed = false, noticeTimer;
  const esc = s => String(s ?? "").replace(/[&<>"']/g,c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function save() { try { localStorage.setItem(storage,JSON.stringify(state)); } catch {} }
  function toast(message) {
    notice.textContent = message; clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { notice.textContent = ""; }, 2400);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast("Copied to clipboard."); }
    catch { toast("Copy unavailable. Select the text and copy it manually."); }
  }
  function download(name,text) {
    const url = URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
    const a = document.createElement("a"); a.href=url; a.download=name; a.click();
    setTimeout(() => URL.revokeObjectURL(url),1000); toast("Draft downloaded.");
  }
  function intro(kicker,title,desc) {
    return '<div class="intro"><div class="eyebrow">'+esc(kicker)+'</div><h1>'+esc(title)+'</h1><p class="muted">'+esc(desc)+'</p></div>';
  }
  function source(key) {
    return '<p class="source">Reference <a href="'+esc(data.sources[key])+'" target="_blank" rel="noreferrer">'+esc(data.sources[key])+'</a></p>';
  }
  function inbox() {
    const c = data.cases.find(x => x.id === selected);
    content.innerHTML = intro("01 / Customer care","Support inbox","Five fictional messages with editable replies grounded in TensorPass documentation.")+
      '<div class="columns"><section class="card"><h2>Messages</h2><div class="case-list">'+
      data.cases.map(x => '<button class="case '+(x.id===selected?"active":"")+'" data-case="'+x.id+'"><strong>'+esc(x.subject)+'</strong><small>'+esc(x.id+' · '+x.channel+(state.prepared[x.id]?" · Prepared":""))+'</small></button>').join("")+
      '</div></section><section class="card"><div class="eyebrow">'+esc(c.id)+'</div><h2>'+esc(c.subject)+'</h2>'+
      '<span class="tag">'+esc(c.channel)+'</span><span class="tag">'+esc(c.audience)+'</span><span class="tag">'+esc(c.topic)+'</span>'+
      '<div class="message">'+esc(c.message)+'</div><label for="reply">Reply draft</label>'+
      '<textarea id="reply">'+esc(state.drafts[c.id] ?? c.reply)+'</textarea>'+
      '<div class="actions"><button class="primary" data-action="save-reply">Save draft</button><button class="secondary" data-action="copy-reply">Copy reply</button><button class="secondary" data-action="prepare">'+(state.prepared[c.id]?"Reopen":"Mark prepared")+'</button></div>'+source(c.source)+'</section></div>';
  }
  function help() {
    content.innerHTML = intro("02 / Documentation","Help center","Search the sample help articles and save suggested edits locally.")+
      '<section class="card"><label for="search">Search articles</label><input id="search" placeholder="Try plans or providers" value="'+esc(query)+'"><div id="article-results"></div></section>';
    articles();
  }
  function articles() {
    const box = document.getElementById("article-results");
    const found = searchArticles(data.articles,query);
    box.innerHTML = found.length ? found.map(a => {
      const i = data.articles.indexOf(a);
      return '<article class="article"><span class="tag">'+esc(a.topic)+'</span><h3>'+esc(a.title)+'</h3>'+
        '<label for="article-'+i+'">Suggested article text</label><textarea id="article-'+i+'" data-article="'+i+'">'+esc(state.articleDrafts[i] ?? a.body)+'</textarea>'+source(a.source)+'</article>';
    }).join("") : '<p class="muted">No matching articles.</p>';
  }
  const handoffText = "Title: Help search stays empty after clearing a query\nEnvironment: Local simulated help search\nSteps\n1. Search for Platforms.\n2. Clear the search field.\nExpected: All three articles appear.\nActual in the simulation: The result list remains empty.\nImpact: Readers cannot browse articles after clearing a search.\nSuggested priority: Normal.\nEvidence: Local demonstration below. This is a fictional issue.";
  function handoff() {
    content.innerHTML = intro("03 / Engineering handoff","Issue handoff","A reproducible local simulation of a help-search display issue.")+
      '<div class="columns"><section class="card"><h2>Reproduction</h2><div class="notice-box">This is a deliberately simulated UI issue. It is not a report about the live TensorPass product.</div>'+
      '<label for="mock-search">Demo search</label><input id="mock-search" placeholder="Type Platforms, then clear it">'+
      '<div id="mock-results" class="message"></div><label><input id="fixed" type="checkbox" '+(fixed?"checked":"")+' style="width:auto"> Show expected behavior</label>'+
      '<div class="actions"><button class="secondary" data-action="run-repro">Run reproduction steps</button></div><pre id="repro-output" hidden></pre></section>'+
      '<section class="card"><h2>Engineering handoff</h2><label for="handoff-draft">Issue report</label><textarea id="handoff-draft">'+esc(state.handoffDraft || handoffText)+'</textarea>'+
      '<div class="actions"><button class="primary" data-action="save-handoff">Save draft</button><button class="secondary" data-action="copy-handoff">Copy report</button></div></section></div>';
    mockQuery("");
  }
  let mockHistory = [];
  function mockQuery(q) {
    mockHistory.push(q);
    const results = simulateSearch(mockHistory,fixed).at(-1);
    document.getElementById("mock-results").textContent = results.length ? results.join(" · ") : "No articles displayed.";
  }
  const statusText = "DEMO ONLY — Hypothetical incident\nInvestigating reports that help search results do not reappear after the search is cleared. Browsing the help page directly remains available. We’ll share an update when we have more information.";
  function status() {
    content.innerHTML = intro("04 / Communications","Status update draft","Practice a concise incident update without asserting a live outage.")+
      '<section class="card"><div class="notice-box">Simulation only. Check the real status page before communicating about an actual incident.</div>'+
      '<label for="status-draft">Public update draft</label><textarea id="status-draft">'+esc(state.statusDraft || statusText)+'</textarea>'+
      '<div class="actions"><button class="primary" data-action="save-status">Save draft</button><button class="secondary" data-action="copy-status">Copy draft</button></div>'+source("status")+'</section>';
  }
  function insights() {
    const s = summarize(data.monthly);
    content.innerHTML = intro("05 / Operations","Monthly insights","A sample report calculated from fictional support counts.")+
      '<div class="metric-grid"><div class="card metric"><strong>'+s.total+'</strong>Sample messages</div>'+
      '<div class="card metric"><strong>'+s.ranked.length+'</strong>Topics</div><div class="card metric"><strong>'+s.ranked[0].percent+'%</strong>Largest topic</div></div>'+
      '<section class="card"><h2>Questions by topic</h2>'+s.ranked.map(r =>
        '<div class="bar-row"><span>'+esc(r.topic)+'</span><div class="bar-track"><div class="bar" style="width:'+r.percent+'%"></div></div><strong>'+r.count+'</strong></div>').join("")+
      '<h3>Suggested follow-up</h3><p>Prioritize a clearer explanation of usage and plan limits, the largest topic in this sample. Review provider-specific links next.</p>'+
      '<div class="actions"><button class="primary" data-action="export-insights">Download report</button></div></section>';
  }
  function render() {
    document.querySelectorAll("[data-page]").forEach(b => {
      b.classList.toggle("active",b.dataset.page===page);
      if (b.dataset.page===page) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current");
    });
    ({inbox,help,handoff,status,insights})[page]();
  }
  document.addEventListener("input",e => {
    if (e.target.id==="search") { query=e.target.value; articles(); }
    if (e.target.dataset.article !== undefined) { state.articleDrafts[e.target.dataset.article]=e.target.value; save(); }
    if (e.target.id==="reply") { state.drafts[selected]=e.target.value; save(); }
    if (e.target.id==="mock-search") mockQuery(e.target.value);
  });
  document.addEventListener("change",e => {
    if (e.target.id==="fixed") { fixed=e.target.checked; mockQuery(document.getElementById("mock-search").value); }
  });
  document.addEventListener("click",e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.page) { page=b.dataset.page; mockHistory=[]; render(); return; }
    if (b.dataset.case) { selected=b.dataset.case; render(); return; }
    const a=b.dataset.action;
    const val=id => document.getElementById(id).value;
    if (a==="save-reply") { state.drafts[selected]=val("reply"); save(); toast("Reply draft saved."); }
    if (a==="copy-reply") copy(val("reply"));
    if (a==="prepare") { state.prepared[selected]=!state.prepared[selected]; save(); render(); toast("Message updated."); }
    if (a==="save-handoff") { state.handoffDraft=val("handoff-draft"); save(); toast("Handoff saved."); }
    if (a==="copy-handoff") copy(val("handoff-draft"));
    if (a==="run-repro") {
      mockHistory=[];
      const result=simulateSearch(["Platforms",""],fixed);
      const out=document.getElementById("repro-output"); out.hidden=false;
      out.textContent="1. Search Platforms → "+result[0].join(", ")+"\n2. Clear search → "+(result[1].join(", ") || "No results")+
        "\nExpected after clearing → Platforms, Plans, Providers";
    }
    if (a==="save-status") { state.statusDraft=val("status-draft"); save(); toast("Status draft saved."); }
    if (a==="copy-status") copy(val("status-draft"));
    if (a==="export-insights") {
      const s=summarize(data.monthly);
      download("sample-monthly-insights.txt","FICTIONAL SAMPLE — Monthly support insights\nTotal: "+s.total+"\n"+
        s.ranked.map(r=>r.topic+": "+r.count+" ("+r.percent+"%)").join("\n")+"\nFollow-up: Clarify usage and plan limits.");
    }
  });
  render();
})();
