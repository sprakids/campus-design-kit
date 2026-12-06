(() => {
  const filters = [...document.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("#cards article")];
  const search = document.querySelector("input[type=search]");
  let savedOnly = false;

  function filterCards() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const card of cards) {
      const content = card.querySelector("h2").textContent + card.querySelector("p").textContent;
      const saved = card.querySelector("button").getAttribute("aria-pressed") === "true";
      card.hidden = (savedOnly && !saved) || !content.toLowerCase().includes(query);
      if (!card.hidden) count++;
    }
    document.querySelector("#empty").hidden = count !== 0;
    document.querySelector("#count").textContent = count + "개 자료";
  }
  for (const button of filters) button.addEventListener("click", () => {
    savedOnly = button.dataset.filter === "saved";
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    filterCards();
  });
  for (const card of cards) {
    const button = card.querySelector("button");
    button.addEventListener("click", () => {
      const selected = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(selected));
      button.firstElementChild.textContent = selected ? "✓" : "＋";
      button.querySelector(".save-label").textContent = selected ? "보관 중" : "보관하기";
      filterCards();
      if (card.hidden) (cards.find(item => !item.hidden)?.querySelector("button") || filters[1]).focus();
    });
  }
  search.addEventListener("input", filterCards);
  const links = [...document.querySelectorAll("nav a")];
  function updateNavigation() {
    const active = links.find(link => link.hash === location.hash) || links[0];
    links.forEach(link => {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("hashchange", updateNavigation);
  updateNavigation();
  filterCards();
})();
