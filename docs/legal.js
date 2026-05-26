(function () {
  const storageKey = "ichijiLegalLanguage";
  const supported = new Set(["en", "es"]);
  const select = document.querySelector("[data-language-select]");
  const storage = {
    get() {
      try {
        return localStorage.getItem(storageKey);
      } catch {
        return null;
      }
    },
    set(value) {
      try {
        localStorage.setItem(storageKey, value);
      } catch {
        return;
      }
    }
  };
  const saved = storage.get();
  const browserLanguage = (navigator.language || "en").slice(0, 2);
  const initialLanguage = supported.has(saved) ? saved : supported.has(browserLanguage) ? browserLanguage : "en";

  function applyLanguage(language) {
    const nextLanguage = supported.has(language) ? language : "en";
    document.documentElement.dataset.language = nextLanguage;
    document.documentElement.lang = nextLanguage;
    storage.set(nextLanguage);

    if (select) {
      select.value = nextLanguage;
    }
  }

  applyLanguage(initialLanguage);

  if (select) {
    select.addEventListener("change", function (event) {
      applyLanguage(event.target.value);
    });
  }
})();
