(() => {
  const container = document.querySelector("#avatars9");
  if (!container) return;
  const names = ["Sky Builder", "Map Maker"];
  function sync() {
    const buttons = [...container.querySelectorAll(".avatar9")];
    buttons.forEach((button, index) => {
      button.style.display = index < 2 ? "block" : "none";
      if (index < 2) {
        const label = button.querySelector("span");
        if (label) label.textContent = names[index];
        button.setAttribute("aria-label", names[index]);
      }
    });
  }
  new MutationObserver(sync).observe(container, { childList: true });
  sync();
})();
