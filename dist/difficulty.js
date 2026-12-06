(() => {
  const stages = [
    { type: "Picture Quest", difficulty: "Easy" },
    { type: "Planner Challenge", difficulty: "Medium" }
  ];

  function syncLevelCards() {
    document.querySelectorAll("#levels .tile").forEach((tile, index) => {
      const stage = stages[index];
      if (!stage) return;
      const small = tile.querySelector("small");
      if (small) {
        const next = `${small.textContent.split(" • ")[0]} • ${stage.type} • ${stage.difficulty}`;
        if (small.textContent !== next) small.textContent = next;
      }
      tile.setAttribute("aria-label", `${tile.textContent.trim()} — ${stage.type}, ${stage.difficulty}`);
    });
  }

  function syncQuizStage() {
    const category = document.querySelector("#category");
    if (!category) return;
    const text = category.textContent || "";
    const stage = text.includes("Ages 8–9") ? stages[1] : stages[0];
    if (!text.includes(stage.type)) category.textContent = `${text} • ${stage.type} • ${stage.difficulty}`;
  }

  const observer = new MutationObserver(() => {
    syncLevelCards();
    syncQuizStage();
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  syncLevelCards();
  syncQuizStage();
})();
