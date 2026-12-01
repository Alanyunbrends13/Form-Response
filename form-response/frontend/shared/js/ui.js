/**
 * Utilitários de interface compartilhados entre as telas.
 */
const TOAST_DURATION_MS = 3500;

const NAV_LINKS = [
    { page: "formularios", label: "Formulários" },
    { page: "cadastro-formulario", label: "Novo formulário" },
    { page: "respostas", label: "Respostas" },
];

/** Monta o menu superior; "activePage" é o nome da pasta da tela atual. */
function renderNavbar(activePage) {
    const navbar = document.getElementById("navbar");
    const links = NAV_LINKS.map(({ page, label }) => {
        const activeClass = page === activePage ? "nav-link active" : "nav-link";
        return `<a class="${activeClass}" href="../${page}/index.html">${label}</a>`;
    }).join("");

    navbar.innerHTML = `
        <div class="navbar-content">
            <span class="brand">FormFlex</span>
            <nav class="nav-links">${links}</nav>
        </div>
    `;
}

function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), TOAST_DURATION_MS);
}

function showError(error) {
    console.error(error);
    const message = error instanceof TypeError
        ? "Não foi possível conectar ao servidor. Verifique se o backend está rodando."
        : error.message;
    showToast(message, "error");
}

function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value ?? "";
    return div.innerHTML;
}

function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function pageUrl(page, params = {}) {
    const query = new URLSearchParams(params).toString();
    return `../${page}/index.html${query ? `?${query}` : ""}`;
}

/** Data/hora local no formato aceito pelo LocalDateTime do Java (sem fuso). */
function currentLocalDateTime() {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().slice(0, 19);
}

function formatDateTime(isoValue) {
    if (!isoValue) {
        return "-";
    }
    return new Date(isoValue).toLocaleString("pt-BR");
}

function generateId() {
    if (window.crypto?.randomUUID) {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function setLoading(container, message = "Carregando...") {
    container.innerHTML = `<p class="empty-state">${escapeHtml(message)}</p>`;
}
