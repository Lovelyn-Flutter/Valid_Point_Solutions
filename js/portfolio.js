// ===============================
// Portfolio rendering + modal
// Requires: js/data.js (PROJECTS)
// ===============================

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.substring(2), v);
    else node.setAttribute(k, v);
  });
  children.forEach(c => node.appendChild(typeof c === "string" ? document.createTextNode(c) : c));
  return node;
}

function renderPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  if (!grid || !Array.isArray(PROJECTS)) return;

  grid.innerHTML = "";

  PROJECTS.forEach((p, idx) => {
    const card = el("div", { class: `card reveal ${idx % 3 === 1 ? "reveal-delay-1" : idx % 3 === 2 ? "reveal-delay-2" : ""}` }, [
      el("div", { class: "project-thumb" }, [
        el("img", { src: p.image, alt: `${p.title} preview` })
      ]),
      el("div", { class: "project-meta" }, [
        el("span", { class: "badge" }, [p.type]),
        el("span", { class: "badge" }, [p.industry]),
        el("span", { class: "badge orange" }, [p.status])
      ]),
      el("div", { class: "title" }, [p.title]),
      el("p", { class: "desc" }, [p.description]),
      el("div", { style: "margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;" }, [
        el("button", {
          class: "btn btn-outline",
          onclick: () => openModal(p)
        }, ["View Details"]),
        el("a", {
          class: "btn btn-primary",
          href: "contact.html"
        }, ["Start Similar Project"])
      ])
    ]);

    grid.appendChild(card);
  });
}

function openModal(p) {
  const modal = document.getElementById("projectModal");
  const title = document.getElementById("modalTitle");
  const img = document.getElementById("modalImage");
  const type = document.getElementById("modalType");
  const industry = document.getElementById("modalIndustry");
  const status = document.getElementById("modalStatus");
  const desc = document.getElementById("modalDesc");
  const actions = document.getElementById("modalActions");

  title.textContent = p.title;
  img.src = p.image;
  img.alt = `${p.title} preview`;

  type.textContent = p.type;
  industry.textContent = p.industry;
  status.textContent = p.status;
  desc.textContent = p.description;

  actions.innerHTML = "";

  if (p.liveUrl) {
    actions.appendChild(el("a", { class: "btn btn-outline", href: p.liveUrl, target: "_blank", rel: "noopener" }, ["View Live Website"]));
  }
  if (p.playStoreUrl) {
    actions.appendChild(el("a", { class: "btn btn-primary", href: p.playStoreUrl, target: "_blank", rel: "noopener" }, ["View on Play Store"]));
  }

  // Always show WhatsApp shortcut
  actions.appendChild(el("a", { class: "btn btn-outline", href: "#", "data-whatsapp": "" }, ["Ask about this project"]));

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  // When modal opens, wire WhatsApp link using same message
  const waBtn = actions.querySelector("[data-whatsapp]");
  if (waBtn) {
    waBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = `Hi ValidPoint Solutions, I viewed "${p.title}" in your portfolio. I’d like something similar. Please share next steps.`;
      const number = "2348012345678"; // placeholder (same as main.js)
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    }, { once: true });
  }
}

function closeModal() {
  const modal = document.getElementById("projectModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio();

  const closeBtn = document.getElementById("modalClose");
  const modal = document.getElementById("projectModal");

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
