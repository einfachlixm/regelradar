// Die Regeltexte werden ergänzt, sobald ihre Nutzung geklärt bzw. freigegeben ist.
const rules = [];
const input = document.querySelector("#query");
const results = document.querySelector("#results");
const count = document.querySelector("#count");

function render() {
  const q = input.value.trim().toLocaleLowerCase("de");
  const matches = rules.filter(rule =>
    `${rule.paragraph} ${rule.title} ${rule.text}`.toLocaleLowerCase("de").includes(q)
  );
  count.textContent = q
    ? `${matches.length} Treffer`
    : `${rules.length} Regeln verfügbar`;
  if (!matches.length) {
    results.innerHTML = `<p class="empty">${q ? "Keine passenden Regeln gefunden." : "Die Regeltexte werden hier ergänzt."}</p>`;
    return;
  }
  results.replaceChildren(...matches.map(rule => {
    const article = document.createElement("article");
    article.className = "result";
    const heading = document.createElement("h2");
    heading.textContent = `${rule.paragraph} – ${rule.title}`;
    const body = document.createElement("p");
    body.textContent = rule.text;
    article.append(heading, body);
    return article;
  }));
}
input.addEventListener("input", render);
