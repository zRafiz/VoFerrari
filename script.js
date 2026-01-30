// ===========================
// Config do negócio (edite aqui)
// ===========================
const CONFIG = {
  brand: "VôFerrari",
  owner: "Antônio Ferrari",
  slogan: "Comedouros sob medida e resistentes",
  serviceArea: "Jundiaí, SP e região",
  delivery: "Retirada em Jundiaí • entrega em locais próximos • envio pelos Correios sob consulta",
  fairs: "Vendas em feiras (Parque da Uva) quando estiverem ocorrendo",

  // Formato: 55 + DDD + número (só dígitos)
  whatsappNumber: "5511999748641",
  phoneNumber: "551146011560",

  instagramUser: "antonioferrari38",
  instagramUrl: "https://www.instagram.com/antonioferrari38?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
};

// ===========================
// Utilitários
// ===========================
function onlyDigits(v) {
  return String(v || "").replace(/\D/g, "");
}

function formatBRPhone(digits) {
  const d = onlyDigits(digits);
  // Pega os últimos 11 dígitos (DDD + número) quando houver código do país.
  const local = d.length > 11 ? d.slice(-11) : d;

  const ddd = local.slice(0, 2);
  const num = local.slice(2);

  // Celular (9 dígitos) -> 99999-9999 | Fixo (8 dígitos) -> 9999-9999
  if (num.length === 9) return `+55 (${ddd}) ${num.slice(0, 5)}-${num.slice(5)}`;
  if (num.length === 8) return `+55 (${ddd}) ${num.slice(0, 4)}-${num.slice(4)}`;

  return `+55 (${ddd}) ${num}`;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setHref(id, value) {
  const el = document.getElementById(id);
  if (el) el.setAttribute("href", value);
}

// ===========================
// Preenche informações no HTML
// ===========================
(function hydrateBusinessInfo() {
  setText("serviceAreaText", CONFIG.serviceArea);
  setText("deliveryText", CONFIG.delivery);
  setText("fairsText", CONFIG.fairs);

  setText("brandName", CONFIG.brand);
  setText("brandSub", `${CONFIG.owner} • Comedouros para Pets`);
  setText("sloganText", `“${CONFIG.slogan}”`);

  // WhatsApp (texto e links)
  const waPretty = formatBRPhone(CONFIG.whatsappNumber);
  setText("waTopText", waPretty);
  setText("waContactText", waPretty);

  // Instagram
  const igUrl = (CONFIG.instagramUrl && CONFIG.instagramUrl.trim())
    ? CONFIG.instagramUrl.trim()
    : `https://instagram.com/${CONFIG.instagramUser}`;
  document.querySelectorAll(".js-ig").forEach(a => {
    a.setAttribute("href", igUrl);
  });
  setText("igText", `@${CONFIG.instagramUser}`);
  setText("igContactText", `@${CONFIG.instagramUser}`);

  // Telefone
  const phonePretty = formatBRPhone(CONFIG.phoneNumber);
  setText("phoneText", phonePretty.replace("+55 ", "")); // topbar sem +55 fica mais “limpo”
  setText("phoneContactText", phonePretty.replace("+55 ", ""));

  const phoneHref = `tel:+${onlyDigits(CONFIG.phoneNumber)}`;
  setHref("phoneLink", phoneHref);
  setHref("phoneContactLink", phoneHref);

  // Links do WhatsApp (com mensagem pronta)
  document.querySelectorAll(".js-wa").forEach(a => {
    const text = a.getAttribute("data-text") || "Olá! Quero um orçamento de comedouro para meu pet.";
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    a.setAttribute("href", url);
  });
})();

// ===========================
// Tema (claro/escuro)
// ===========================
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (themeToggle) themeToggle.textContent = "🌙";
    if (themeToggle) themeToggle.setAttribute("aria-pressed", "true");
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (themeToggle) themeToggle.textContent = "☀️";
    if (themeToggle) themeToggle.setAttribute("aria-pressed", "false");
  }
}

(function initTheme() {
  // Padrão: claro. Se o usuário escolher, persistimos.
  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      localStorage.setItem("theme", next);
      applyTheme(next);
    });
  }
})();

// ===========================
// Menu Mobile
// ===========================
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("isOpen");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("isOpen");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// ===========================
// Ano no rodapé
// ===========================
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// ===========================
// Lightbox da Galeria
// ===========================
const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(src) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightbox.classList.add("isOpen");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("isOpen");
  lightbox.setAttribute("aria-hidden", "true");
  if (lightboxImg) lightboxImg.src = "";
}

if (gallery) {
  gallery.addEventListener("click", (e) => {
    const btn = e.target.closest(".gallery__item");
    if (!btn) return;
    const full = btn.getAttribute("data-full");
    if (full) openLightbox(full);
  });
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// ===========================
// Catálogo: filtros + busca
// ===========================
const catalogGrid = document.getElementById("catalogGrid");
const chips = document.getElementById("catalogChips");
const search = document.getElementById("catalogSearch");

let activeFilter = "all";

function normalize(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function applyCatalogFilters() {
  if (!catalogGrid) return;
  const q = normalize(search?.value || "");

  catalogGrid.querySelectorAll(".catalogItem").forEach(item => {
    const tags = normalize(item.getAttribute("data-tags") || "");
    const text = normalize(item.textContent || "");

    const matchesFilter = activeFilter === "all" ? true : tags.includes(activeFilter);
    const matchesSearch = !q ? true : (tags.includes(q) || text.includes(q));

    item.style.display = (matchesFilter && matchesSearch) ? "" : "none";
  });
}

if (chips) {
  chips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;

    activeFilter = btn.getAttribute("data-filter") || "all";

    chips.querySelectorAll(".chip").forEach(b => b.classList.remove("isActive"));
    btn.classList.add("isActive");

    applyCatalogFilters();
  });
}

if (search) {
  search.addEventListener("input", applyCatalogFilters);
}

// ===========================
// Botões "Quero este" (envia código pro WhatsApp)
// ===========================
function openWhatsAppWithText(text) {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
}

document.querySelectorAll(".js-order").forEach(btn => {
  btn.addEventListener("click", () => {
    const code = btn.getAttribute("data-code") || "";
    const name = btn.getAttribute("data-name") || "Modelo";

    const text =
      `Olá! Tenho interesse no produto:\n` +
      `Modelo: ${name}\n` +
      `Código: ${code}\n\n` +
      `Para quem/uso: [CÃO/GATO/PÁSSARO]\n` +
      `Porte/medidas: [INFORME]\n` +
      `Cidade/Bairro: [SUA CIDADE]`;

    openWhatsAppWithText(text);

    // Também preenche o campo "Modelo do catálogo" do formulário, se existir
    const codeInput = document.querySelector('input[name="catalogCode"]');
    if (codeInput) codeInput.value = code;

    const contatoSection = document.getElementById("contato");
    if (contatoSection) contatoSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===========================
// Formulário (validação + abre WhatsApp)
// ===========================
const form = document.getElementById("leadForm");
const formStatus = document.getElementById("formStatus");

function setError(fieldEl, message) {
  const err = fieldEl.parentElement?.querySelector(".error");
  if (err) err.textContent = message || "";
  fieldEl.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateRequired(input) {
  if (!input.value || !input.value.trim()) return "Este campo é obrigatório.";
  return "";
}

function validatePhone(input) {
  const v = (input.value || "").replace(/\D/g, "");
  if (v.length < 10) return "Informe um WhatsApp válido (com DDD).";
  return "";
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.elements["name"];
    const whatsapp = form.elements["whatsapp"];
    const type = form.elements["type"];
    const size = form.elements["size"];
    const catalogCode = form.elements["catalogCode"];
    const message = form.elements["message"];

    let ok = true;

    let err = validateRequired(name);
    setError(name, err); if (err) ok = false;

    err = validateRequired(whatsapp) || validatePhone(whatsapp);
    setError(whatsapp, err); if (err) ok = false;

    err = validateRequired(size);
    setError(size, err); if (err) ok = false;

    err = validateRequired(type);
    setError(type, err); if (err) ok = false;

    err = validateRequired(message);
    setError(message, err); if (err) ok = false;

    if (!ok) {
      if (formStatus) formStatus.textContent = "Revise os campos marcados acima.";
      return;
    }

    const text =
      `Olá! Meu nome é ${name.value.trim()}.\n` +
      `WhatsApp: ${whatsapp.value.trim()}\n` +
      `Tamanho desejado: ${size.value}\n` +
      `Tipo: ${type.value}\n` +
      (catalogCode?.value?.trim() ? `Código do catálogo: ${catalogCode.value.trim()}\n` : "") +
      `Mensagem: ${message.value.trim()}`;

    if (formStatus) formStatus.textContent = "Abrindo o WhatsApp com sua mensagem...";
    openWhatsAppWithText(text);

    form.reset();
  });

  form.querySelectorAll("input,select,textarea").forEach(el => {
    el.addEventListener("input", () => setError(el, ""));
    el.addEventListener("change", () => setError(el, ""));
  });
}


// ===========================
// Catálogo: Lightbox com 3 fotos (frente + topo + lateral)
// ===========================
const prodLightbox = document.getElementById("prodLightbox");
const prodLightboxClose = document.getElementById("prodLightboxClose");
const prodLbTitle = document.getElementById("prodLbTitle");

const prodMainImg = document.getElementById("prodLbMain");
const prodTopImg = document.getElementById("prodLbTop");
const prodSideImg = document.getElementById("prodLbSide");

const prodTopBtn = document.getElementById("prodTopBtn");
const prodSideBtn = document.getElementById("prodSideBtn");

function guessAltViews(frontSrc) {
  const src = String(frontSrc || "");
  const dot = src.lastIndexOf(".");
  if (dot === -1) return { top: "", side: "" };
  const base = src.slice(0, dot);
  const ext = src.slice(dot);
  return {
    top: `${base}-top${ext}`,
    side: `${base}-side${ext}`,
  };
}

function markMissing(btnEl, isMissing, label) {
  if (!btnEl) return;
  btnEl.classList.toggle("isMissing", !!isMissing);
  btnEl.setAttribute("aria-disabled", isMissing ? "true" : "false");
  btnEl.title = isMissing ? `Imagem ${label} não disponível` : `Ver imagem ${label}`;
}

function setImgSafe(imgEl, btnEl, src, label) {
  if (!imgEl) return;
  const s = String(src || "").trim();

  // Sem src => marca como ausente
  if (!s) {
    imgEl.removeAttribute("src");
    imgEl.alt = `Imagem ${label} não disponível`;
    markMissing(btnEl, true, label);
    return;
  }

  // Reset estado
  markMissing(btnEl, false, label);

  imgEl.src = s;
  imgEl.alt = label;

  imgEl.onerror = () => {
    imgEl.removeAttribute("src");
    imgEl.alt = `Imagem ${label} não disponível`;
    markMissing(btnEl, true, label);
    imgEl.onerror = null;
  };
}

function openProdLightbox({ title, front, top, side }) {
  if (!prodLightbox) return;

  if (prodLbTitle) prodLbTitle.textContent = title || "Produto";

  // Principal começa com a foto da frente
  setImgSafe(prodMainImg, null, front, "Frente");

  // Thumbs: topo e lateral (por padrão tentamos adivinhar pelo nome do arquivo)
  const guessed = guessAltViews(front);
  setImgSafe(prodTopImg, prodTopBtn, top || guessed.top, "Topo");
  setImgSafe(prodSideImg, prodSideBtn, side || guessed.side, "Lateral");

  prodLightbox.classList.add("isOpen");
  prodLightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProdLightbox() {
  if (!prodLightbox) return;
  prodLightbox.classList.remove("isOpen");
  prodLightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (prodLbTitle) prodLbTitle.textContent = "";
  if (prodMainImg) prodMainImg.removeAttribute("src");
  if (prodTopImg) prodTopImg.removeAttribute("src");
  if (prodSideImg) prodSideImg.removeAttribute("src");

  markMissing(prodTopBtn, false, "Topo");
  markMissing(prodSideBtn, false, "Lateral");
}

// Abre ao clicar na imagem do catálogo
if (catalogGrid) {
  catalogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".catalogThumb");
    if (!btn) return;

    const card = btn.closest(".catalogItem");
    const title = card?.querySelector("h3")?.textContent?.trim() || "Produto";

    const front = btn.getAttribute("data-front") || btn.querySelector("img")?.getAttribute("src") || "";
    const top = btn.getAttribute("data-top") || "";
    const side = btn.getAttribute("data-side") || "";

    openProdLightbox({ title, front, top, side });
  });
}

// Troca a imagem principal ao clicar nas miniaturas
function swapMainFromThumb(imgEl, btnEl, label) {
  if (!imgEl || !prodMainImg || !btnEl) return;
  if (btnEl.classList.contains("isMissing")) return;
  if (!imgEl.getAttribute("src")) return;
  setImgSafe(prodMainImg, null, imgEl.getAttribute("src"), label);
}

if (prodTopBtn) prodTopBtn.addEventListener("click", () => swapMainFromThumb(prodTopImg, prodTopBtn, "Topo"));
if (prodSideBtn) prodSideBtn.addEventListener("click", () => swapMainFromThumb(prodSideImg, prodSideBtn, "Lateral"));

// Fechar
if (prodLightboxClose) prodLightboxClose.addEventListener("click", closeProdLightbox);
if (prodLightbox) {
  prodLightbox.addEventListener("click", (e) => {
    // Clique fora do painel fecha
    if (e.target === prodLightbox) closeProdLightbox();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProdLightbox();
});
