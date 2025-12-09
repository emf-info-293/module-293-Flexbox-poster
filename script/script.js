document.querySelectorAll(".controls").forEach((form) => {
  const targetSel = form.dataset.target;
  const target = document.querySelector(targetSel);
  const card = form.closest(".card");
  const codeBlock = card ? card.querySelector(".code code") : null;

  const apply = () => {
    // reset (on garde display:flex)
    target.style.flexDirection = "";
    target.style.flexWrap = "";
    target.style.justifyContent = "";
    target.style.alignItems = "";
    target.style.alignContent = "";

    // --- container props ---
    const dir = form.querySelector('[name="flex-direction"]');
    if (dir) target.style.flexDirection = dir.value;

    const wrap = form.querySelector('[name="flex-wrap"]');
    if (wrap) target.style.flexWrap = wrap.value;

    const justify = form.querySelector('[name="justify-content"]');
    if (justify) target.style.justifyContent = justify.value;

    const ai = form.querySelector('[name="align-items"]');
    if (ai) target.style.alignItems = ai.value;

    const ac = form.querySelector('[name="align-content"]');
    if (ac) target.style.alignContent = ac.value;

    // --- order demo ---
    form.querySelectorAll('input[name^="order-"]').forEach((inp) => {
      const n = inp.name.split("-")[1];
      const item = target.querySelector(`.item[data-item="${n}"]`);
      if (item) item.style.order = inp.value;
    });

    // --- flex demo (sur l'item .is-focus) ---
    const fg = form.querySelector('[name="flex-grow"]');
    const fs = form.querySelector('[name="flex-shrink"]');
    const fb = form.querySelector('[name="flex-basis"]');
    if (fg || fs || fb) {
      const focusItem = target.querySelector(".is-focus");
      if (focusItem) {
        focusItem.style.flexGrow = fg ? fg.value : 0;
        focusItem.style.flexShrink = fs ? fs.value : 1;
        focusItem.style.flexBasis = fb ? fb.value : "auto";
      }
    }

    // --- align-self demo (sur .is-self) ---
    const as = form.querySelector('[name="align-self"]');
    if (as) {
      const selfItem = target.querySelector(".is-self");
      if (selfItem) selfItem.style.alignSelf = as.value;
    }

    // met à jour le code affiché
    updateCode();
  };

  const updateCode = () => {
    if (!codeBlock) return;

    const hasDir = !!form.querySelector('[name="flex-direction"]');
    const hasWrap = !!form.querySelector('[name="flex-wrap"]');
    const hasJustify = !!form.querySelector('[name="justify-content"]');
    const hasAlignItems = !!form.querySelector('[name="align-items"]');
    const hasAlignContent = !!form.querySelector('[name="align-content"]');
    const hasOrderInputs =
      form.querySelectorAll('input[name^="order-"]').length > 0;
    const hasFlexInputs =
      !!form.querySelector('[name="flex-grow"]') ||
      !!form.querySelector('[name="flex-shrink"]') ||
      !!form.querySelector('[name="flex-basis"]');
    const hasAlignSelf = !!form.querySelector('[name="align-self"]');

    // helpers pour formatter
    const line = (prop, val, comment = "") =>
      `  <span class="tok-prop">${prop}</span>: <span class="tok-val">${val}</span>;${
        comment ? ` <span class="tok-com">/* ${comment} */</span>` : ""
      }`;

    const containerBlock = (lines) =>
      `<span class="tok-sel">.container</span> <span class="tok-brace">{</span>
  ${lines.join("\n")}
  <span class="tok-brace">}</span>`;

    // flex-direction
    if (hasDir) {
      const v = form.querySelector('[name="flex-direction"]').value;
      codeBlock.innerHTML = containerBlock([
        line("display", "flex"),
        line("flex-direction", v, v === "row" ? "défaut" : ""),
      ]);
      return;
    }

    // flex-wrap (sans align-content)
    if (hasWrap && !hasAlignContent) {
      const v = form.querySelector('[name="flex-wrap"]').value;
      codeBlock.innerHTML = containerBlock([
        line("display", "flex"),
        line("flex-wrap", v, v === "nowrap" ? "défaut" : ""),
      ]);
      return;
    }

    // justify-content
    if (hasJustify) {
      const v = form.querySelector('[name="justify-content"]').value;
      codeBlock.innerHTML = containerBlock([
        line("display", "flex"),
        line("justify-content", v, v === "flex-start" ? "défaut" : ""),
      ]);
      return;
    }

    // align-items
    if (hasAlignItems) {
      const v = form.querySelector('[name="align-items"]').value;
      codeBlock.innerHTML = containerBlock([
        line("display", "flex"),
        line("align-items", v, v === "stretch" ? "défaut" : ""),
      ]);
      return;
    }

    // align-content (avec wrap)
    if (hasAlignContent) {
      const acv = form.querySelector('[name="align-content"]').value;
      const wrapVal =
        target.style.flexWrap || getComputedStyle(target).flexWrap;
      codeBlock.innerHTML = containerBlock([
        line("display", "flex"),
        line("flex-wrap", wrapVal),
        line("align-content", acv, acv === "stretch" ? "défaut" : ""),
      ]);
      return;
    }

    // order
    if (hasOrderInputs) {
      const v1 = form.querySelector('[name="order-1"]').value;
      const v2 = form.querySelector('[name="order-2"]').value;
      const v3 = form.querySelector('[name="order-3"]').value;

      codeBlock.innerHTML = `<span class="tok-sel">.item[data-item="1"]</span> <span class="tok-brace">{</span>
  ${line("order", v1, v1 === "0" ? "défaut" : "")}
  <span class="tok-brace">}</span>
  
  <span class="tok-sel">.item[data-item="2"]</span> <span class="tok-brace">{</span>
  ${line("order", v2, v2 === "0" ? "défaut" : "")}
  <span class="tok-brace">}</span>
  
  <span class="tok-sel">.item[data-item="3"]</span> <span class="tok-brace">{</span>
  ${line("order", v3, v3 === "0" ? "défaut" : "")}
  <span class="tok-brace">}</span>`;
      return;
    }

    // flex grow/shrink/basis
    if (hasFlexInputs) {
      const g = form.querySelector('[name="flex-grow"]').value;
      const s = form.querySelector('[name="flex-shrink"]').value;
      const b = form.querySelector('[name="flex-basis"]').value;

      codeBlock.innerHTML = `<span class="tok-sel">.item.is-focus</span> <span class="tok-brace">{</span>
  ${line("flex-grow", g, g === "0" ? "défaut" : "")}
  ${line("flex-shrink", s, s === "1" ? "défaut" : "")}
  ${line("flex-basis", b, b === "auto" ? "défaut" : "")}
    <span class="tok-com">/* équivaut à : flex: ${g} ${s} ${b}; */</span>
  <span class="tok-brace">}</span>`;
      return;
    }

    // align-self
    if (hasAlignSelf) {
      const v = form.querySelector('[name="align-self"]').value;
      codeBlock.innerHTML = `<span class="tok-sel">.item.is-self</span> <span class="tok-brace">{</span>
  ${line("align-self", v, v === "auto" ? "défaut" : "")}
  <span class="tok-brace">}</span>`;
      return;
    }
  };

  form.addEventListener("input", apply);
  apply(); // init
});

// --- Toggle global pour afficher/masquer tous les codes ---
const toggle = document.getElementById("toggleCode");
const codes = () => document.querySelectorAll(".code");

const applyToggle = () => {
  codes().forEach((pre) => pre.classList.toggle("is-hidden", !toggle.checked));
};

toggle.addEventListener("change", applyToggle);
applyToggle(); // init
