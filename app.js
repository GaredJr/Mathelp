(() => {
  const data = window.MATHELP_DATA;

  if (!data || !Array.isArray(data.tabs)) {
    throw new Error("MATHELP_DATA mangler eller er ugyldig.");
  }

  const tabBar = document.querySelector("#tabBar");
  const content = document.querySelector("#content");
  const searchInput = document.querySelector("#searchInput");
  const showTexToggle = document.querySelector("#showTexToggle");
  const resultsSummary = document.querySelector("#resultsSummary");

  const tabMap = new Map(data.tabs.map((tab) => [tab.id, tab]));
  const geoMap = new Map((data.geoCommands || []).map((command) => [command.id, command]));

  const state = {
    activeTabId: getInitialTabId(),
    query: "",
    showTex: readPreference("mathelp.showTex") === "1",
    pendingCommandId: null,
  };

  showTexToggle.checked = state.showTex;

  function getInitialTabId() {
    const hash = window.location.hash.replace(/^#/, "");
    return tabMap.has(hash) ? hash : data.tabs[0].id;
  }

  function readPreference(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writePreference(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore localStorage errors on restrictive file:// contexts.
    }
  }

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatText(value) {
    const source = String(value || "");
    const pattern = /\\\((.+?)\\\)/g;
    let lastIndex = 0;
    let result = "";
    let match;

    while ((match = pattern.exec(source)) !== null) {
      result += escapeHtml(source.slice(lastIndex, match.index));
      result += `
        <span
          class="math-render is-inline"
          data-tex="${escapeHtml(match[1])}"
          data-display="inline"
        ></span>
      `;
      lastIndex = pattern.lastIndex;
    }

    result += escapeHtml(source.slice(lastIndex));
    return result;
  }

  function splitQuery(query) {
    return normalize(query)
      .split(/\s+/)
      .map((part) => part.trim())
      .filter(Boolean);
  }

  function matchesAllTerms(text, terms) {
    if (!terms.length) {
      return true;
    }

    return terms.every((term) => text.includes(term));
  }

  function collectStrings(value) {
    if (typeof value === "string") {
      return [value];
    }

    if (Array.isArray(value)) {
      return value.flatMap((item) => collectStrings(item));
    }

    if (value && typeof value === "object") {
      return Object.values(value).flatMap((item) => collectStrings(item));
    }

    return [];
  }

  function sectionSearchText(tab, section) {
    const resolvedGeoCommands = [
      ...(section.geoCommands || []),
      ...(section.relatedGeoGebra || []),
    ]
      .map((id) => geoMap.get(id))
      .filter(Boolean);

    return normalize(
      [
        tab.title,
        tab.intro,
        ...(tab.keywords || []),
        section.title,
        section.summary,
        ...(section.keywords || []),
        ...collectStrings(section),
        ...collectStrings(resolvedGeoCommands),
      ].join(" ")
    );
  }

  function getTabResults(queryTerms) {
    return data.tabs.map((tab) => {
      const tabLevelText = normalize(
        [tab.title, tab.intro, ...(tab.keywords || [])].join(" ")
      );
      const matchesWholeTab = matchesAllTerms(tabLevelText, queryTerms);
      const visibleSections = matchesWholeTab || !queryTerms.length
        ? tab.sections
        : tab.sections.filter((section) => matchesAllTerms(sectionSearchText(tab, section), queryTerms));

      return {
        tab,
        visibleSections,
        visibleCount: visibleSections.length,
      };
    });
  }

  function ensureActiveTab(results) {
    const current = results.find((entry) => entry.tab.id === state.activeTabId);

    if (current && (current.visibleCount > 0 || !state.query)) {
      return;
    }

    const fallback = results.find((entry) => entry.visibleCount > 0) || results[0];
    state.activeTabId = fallback.tab.id;
    window.history.replaceState(null, "", `#${fallback.tab.id}`);
  }

  function renderFormula(tex, plainText, options = {}) {
    if (!tex) {
      return "";
    }

    const display = options.display !== false;
    const tone = options.tone || "accent";
    const escapedTex = escapeHtml(tex);
    const escapedPlain = plainText ? escapeHtml(plainText) : "";

    return `
      <div class="formula-box" data-tone="${tone}">
        <div class="math-render ${display ? "" : "is-inline"}" data-tex="${escapedTex}" data-display="${display ? "block" : "inline"}"></div>
        ${
          state.showTex
            ? `
              <div class="formula-source">
                <span>TeX</span>
                <code>${escapedTex}</code>
              </div>
              ${
                escapedPlain
                  ? `
                    <div class="formula-source">
                      <span>Tastatur</span>
                      <code>${escapedPlain}</code>
                    </div>
                  `
                  : ""
              }
            `
            : ""
        }
      </div>
    `;
  }

  function renderStep(step) {
    if (typeof step === "string") {
      return `<li>${formatText(step)}</li>`;
    }

    if (step.code) {
      return `
        <li>
          ${step.text ? `<div>${formatText(step.text)}</div>` : ""}
          <pre><code>${escapeHtml(step.code)}</code></pre>
        </li>
      `;
    }

    return `
      <li>
        ${step.text ? `<div>${formatText(step.text)}</div>` : ""}
        ${step.tex ? renderFormula(step.tex, step.plainText, { display: true, tone: step.tone || "accent" }) : ""}
        ${step.note ? `<div class="inline-note">${formatText(step.note)}</div>` : ""}
      </li>
    `;
  }

  function renderRuleCard(rule) {
    return `
      <article class="rule-card">
        <strong>${formatText(rule.label)}</strong>
        ${renderFormula(rule.tex, rule.plainText, { display: true, tone: "warm" })}
        <p>${formatText(rule.explanation)}</p>
      </article>
    `;
  }

  function renderExampleCard(example) {
    return `
      <article class="example-card">
        <strong>${formatText(example.prompt)}</strong>
        ${
          example.steps?.length
            ? `<ol class="step-list">${example.steps.map((step) => renderStep(step)).join("")}</ol>`
            : ""
        }
        ${example.answerTex ? renderFormula(example.answerTex, example.answerText, { display: true }) : ""}
        ${example.explanation ? `<p>${formatText(example.explanation)}</p>` : ""}
        ${
          example.commonMistake
            ? `<p><strong>Typisk feil:</strong> ${formatText(example.commonMistake)}</p>`
            : ""
        }
      </article>
    `;
  }

  function renderCommandCard(command) {
    const title = command.names.join(" / ");
    return `
      <article class="command-card" id="command-${escapeHtml(command.id)}">
        <strong>${escapeHtml(title)}</strong>
        ${renderFormula(command.syntaxTex, command.plainSyntax, { display: true, tone: "warm" })}
        <p>${formatText(command.purpose)}</p>
        <div class="command-meta">
          <p><strong>Eksempel:</strong> ${formatText(command.example)}</p>
          ${
            command.notes?.length
              ? `<ul class="plain-list">${command.notes.map((note) => `<li>${formatText(note)}</li>`).join("")}</ul>`
              : ""
          }
        </div>
        ${
          command.tags?.length
            ? `<div class="command-tags">${command.tags
                .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
                .join("")}</div>`
            : ""
        }
      </article>
    `;
  }

  function renderPythonCard(example) {
    return `
      <article class="python-card">
        <strong>${formatText(example.title)}</strong>
        <p>${formatText(example.summary)}</p>
        <pre><code>${escapeHtml(example.code)}</code></pre>
        ${
          example.lineByLine?.length
            ? `
              <h5>Linje for linje</h5>
              <ol class="line-list">
                ${example.lineByLine.map((line) => `<li>${formatText(line)}</li>`).join("")}
              </ol>
            `
            : ""
        }
        ${
          example.output
            ? `<p><strong>Programmet skriver ut:</strong> ${formatText(example.output)}</p>`
            : ""
        }
      </article>
    `;
  }

  function renderChecklist(items, title = "Steg for steg") {
    if (!items?.length) {
      return "";
    }

    return `
      <div class="content-block">
        <h4>${escapeHtml(title)}</h4>
        <div class="check-grid">
          <article class="check-card">
            <ol class="step-list">
              ${items.map((item) => `<li>${formatText(item)}</li>`).join("")}
            </ol>
          </article>
        </div>
      </div>
    `;
  }

  function renderChipLinks(ids, label) {
    if (!ids?.length) {
      return "";
    }

    const chips = ids
      .map((id) => {
        const tab = tabMap.get(id);
        const command = geoMap.get(id);
        const title = tab?.title || command?.names?.join(" / ") || id;
        const target = tab ? `data-tab-target="${escapeHtml(id)}"` : `data-command-target="${escapeHtml(id)}"`;
        return `<button class="chip" type="button" ${target}>${escapeHtml(title)}</button>`;
      })
      .join("");

    return `
      <div class="content-block">
        <h4>${escapeHtml(label)}</h4>
        <div class="chip-list">${chips}</div>
      </div>
    `;
  }

  function renderSection(section) {
    return `
      <article class="section-card" id="${escapeHtml(section.id)}">
        <div class="section-header">
          <div>
            <h3>${formatText(section.title)}</h3>
            <p class="section-summary">${formatText(section.summary)}</p>
          </div>
          ${
            section.keywords?.length
              ? `<span class="keyword-badge">${escapeHtml(section.keywords.slice(0, 3).join(" • "))}</span>`
              : ""
          }
        </div>

        ${section.rules?.length ? `<div class="content-block"><h4>Huskeregler</h4><div class="rule-grid">${section.rules.map(renderRuleCard).join("")}</div></div>` : ""}
        ${renderChecklist(section.checklist, "Steg for steg")}
        ${section.examples?.length ? `<div class="content-block"><h4>Eksempel</h4><div class="example-grid">${section.examples.map(renderExampleCard).join("")}</div></div>` : ""}
        ${section.pythonExamples?.length ? `<div class="content-block"><h4>Python</h4><div class="python-grid">${section.pythonExamples.map(renderPythonCard).join("")}</div></div>` : ""}
        ${
          section.pitfalls?.length
            ? `
              <div class="content-block">
                <h4>Vanlige feil</h4>
                <ul class="plain-list pitfall-list">
                  ${section.pitfalls.map((pitfall) => `<li>${formatText(pitfall)}</li>`).join("")}
                </ul>
              </div>
            `
            : ""
        }
        ${
          section.doneCriteria?.length
            ? `
              <div class="content-block">
                <h4>Når er uttrykket ferdig?</h4>
                <ul class="plain-list done-list">
                  ${section.doneCriteria.map((item) => `<li>${formatText(item)}</li>`).join("")}
                </ul>
              </div>
            `
            : ""
        }
        ${section.geoCommands?.length ? `<div class="content-block"><h4>GeoGebra-kommandoer</h4><div class="command-grid">${section.geoCommands.map((id) => renderCommandCard(geoMap.get(id))).join("")}</div></div>` : ""}
        ${renderChipLinks(section.relatedGeoGebra, "Snarveier til GeoGebra")}
        ${renderChipLinks(section.relatedTabs, "Relaterte temaer")}
      </article>
    `;
  }

  function renderTabs(results) {
    tabBar.innerHTML = results
      .map(({ tab, visibleCount }) => {
        const isActive = tab.id === state.activeTabId;
        const muted = state.query && visibleCount === 0;
        return `
          <button
            class="tab-button ${muted ? "is-muted" : ""}"
            id="tab-${escapeHtml(tab.id)}"
            role="tab"
            type="button"
            aria-selected="${isActive ? "true" : "false"}"
            aria-controls="panel-${escapeHtml(tab.id)}"
            tabindex="${isActive ? "0" : "-1"}"
            data-tab-id="${escapeHtml(tab.id)}"
          >
            <span>${escapeHtml(tab.title)}</span>
            ${
              state.query
                ? `<span class="tab-button__count">${visibleCount}</span>`
                : ""
            }
          </button>
        `;
      })
      .join("");
  }

  function renderContent(results) {
    const entry = results.find((result) => result.tab.id === state.activeTabId) || results[0];
    const { tab, visibleSections } = entry;
    const hasQuery = state.query.trim().length > 0;

    const shortcuts = tab.shortcutTabs?.length
      ? `
        <div class="shortcut-list">
          ${tab.shortcutTabs
            .map((id) => {
              const target = tabMap.get(id);
              return target
                ? `<button class="shortcut" type="button" data-tab-target="${escapeHtml(target.id)}">${escapeHtml(target.title)}</button>`
                : "";
            })
            .join("")}
        </div>
      `
      : "";

    content.innerHTML = `
      <section
        class="tab-panel"
        id="panel-${escapeHtml(tab.id)}"
        role="tabpanel"
        aria-labelledby="tab-${escapeHtml(tab.id)}"
      >
        <div class="panel-intro">
          <h2>${formatText(tab.title)}</h2>
          <p>${formatText(tab.intro)}</p>
          ${shortcuts}
        </div>
        ${
          visibleSections.length
            ? visibleSections.map(renderSection).join("")
            : `
              <div class="empty-state">
                Ingen treff i denne fanen akkurat nå. Prøv et annet søkeord eller bytt til en annen fane.
              </div>
            `
        }
      </section>
    `;

    if (hasQuery) {
      const totalHits = results.reduce((sum, result) => sum + result.visibleCount, 0);
      resultsSummary.textContent = `${totalHits} seksjonstreff for "${state.query}"`;
    } else {
      resultsSummary.textContent = "Alle seksjoner vises. Bruk søk for å filtrere innholdet.";
    }

    renderMath();
    focusPendingCommand();
  }

  function renderMath() {
    const mathNodes = content.querySelectorAll("[data-tex]");

    mathNodes.forEach((node) => {
      const tex = node.getAttribute("data-tex") || "";
      const displayMode = node.getAttribute("data-display") === "block";

      window.katex.render(tex, node, {
        displayMode,
        throwOnError: false,
        strict: "ignore",
      });
    });
  }

  function focusPendingCommand() {
    if (!state.pendingCommandId) {
      return;
    }

    const target = document.querySelector(`#command-${CSS.escape(state.pendingCommandId)}`);

    if (target) {
      target.classList.add("is-highlighted");
      target.scrollIntoView({ block: "start", behavior: "smooth" });
    }

    state.pendingCommandId = null;
  }

  function render() {
    const queryTerms = splitQuery(state.query);
    const results = getTabResults(queryTerms);
    ensureActiveTab(results);
    renderTabs(results);
    renderContent(results);
  }

  function activateTab(tabId) {
    if (!tabMap.has(tabId)) {
      return;
    }

    state.activeTabId = tabId;
    window.history.replaceState(null, "", `#${tabId}`);
    render();
  }

  tabBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tab-id]");
    if (!button) {
      return;
    }

    activateTab(button.getAttribute("data-tab-id"));
  });

  tabBar.addEventListener("keydown", (event) => {
    const buttons = [...tabBar.querySelectorAll("[data-tab-id]")];
    const currentIndex = buttons.findIndex((button) => button.getAttribute("data-tab-id") === state.activeTabId);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = buttons.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextButton = buttons[nextIndex];
    nextButton.focus();
    activateTab(nextButton.getAttribute("data-tab-id"));
  });

  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value.trim();
    render();
  });

  showTexToggle.addEventListener("change", (event) => {
    state.showTex = event.target.checked;
    writePreference("mathelp.showTex", state.showTex ? "1" : "0");
    render();
  });

  content.addEventListener("click", (event) => {
    const tabTarget = event.target.closest("[data-tab-target]");
    if (tabTarget) {
      activateTab(tabTarget.getAttribute("data-tab-target"));
      content.focus({ preventScroll: true });
      return;
    }

    const commandTarget = event.target.closest("[data-command-target]");
    if (commandTarget) {
      state.pendingCommandId = commandTarget.getAttribute("data-command-target");
      activateTab("geogebra");
    }
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace(/^#/, "");
    if (tabMap.has(hash)) {
      state.activeTabId = hash;
      render();
    }
  });

  render();
})();
