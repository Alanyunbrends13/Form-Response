/**
 * Tela de listagem de formulários: pesquisa por título, edição,
 * acesso à tela de resposta, às respostas e remoção.
 */
const elements = {
    searchForm: document.getElementById("search-form"),
    searchTitle: document.getElementById("search-title"),
    clearSearchButton: document.getElementById("clear-search"),
    tableBody: document.getElementById("form-table-body"),
    status: document.getElementById("form-list-status"),
};

let loadedForms = [];

/* ===== Carregamento ===== */

async function loadForms(title = "") {
    elements.tableBody.innerHTML = "";
    setLoading(elements.status);

    try {
        loadedForms = title ? await FormApi.searchByTitle(title) : await FormApi.listAll();
        renderForms(loadedForms, title);
    } catch (error) {
        elements.status.innerHTML = "";
        showError(error);
    }
}

/* ===== Renderização ===== */

function renderForms(forms, title) {
    elements.tableBody.innerHTML = forms.map(renderFormRow).join("");
    elements.status.innerHTML = forms.length === 0 ? renderEmptyMessage(title) : "";
}

function renderEmptyMessage(title) {
    const message = title
        ? `Nenhum formulário encontrado com o título "${escapeHtml(title)}".`
        : "Nenhum formulário cadastrado.";
    return `<p class="empty-state">${message}</p>`;
}

function renderFormRow(form) {
    const questionCount = form.perguntas?.length ?? 0;

    return `
        <tr>
            <td class="form-code">${escapeHtml(form.codigo)}</td>
            <td><strong>${escapeHtml(form.titulo)}</strong></td>
            <td class="form-description">${escapeHtml(form.descricao)}</td>
            <td><span class="badge">${questionCount}</span></td>
            <td>
                <div class="actions">
                    <a class="btn btn-secondary btn-small" href="${pageUrl("cadastro-formulario", { id: form.id })}">Editar</a>
                    <a class="btn btn-primary btn-small" href="${pageUrl("responder-formulario", { formId: form.id })}">Responder</a>
                    <a class="btn btn-secondary btn-small" href="${pageUrl("respostas", { codigo: form.codigo })}">Respostas</a>
                    <button type="button" class="btn btn-danger btn-small" data-delete-id="${escapeHtml(form.id)}">Excluir</button>
                </div>
            </td>
        </tr>
    `;
}

/* ===== Remoção ===== */

async function handleDeleteClick(event) {
    const button = event.target.closest("[data-delete-id]");
    if (!button) {
        return;
    }

    const form = loadedForms.find(({ id }) => id === button.dataset.deleteId);
    const confirmed = confirm(
        `Excluir o formulário "${form.titulo}" (${form.codigo})?\n` +
        "Todas as respostas dele também serão removidas."
    );
    if (!confirmed) {
        return;
    }

    button.disabled = true;
    try {
        await deleteFormWithResponses(form.id);
        showToast("Formulário e respostas removidos.");
        await loadForms(elements.searchTitle.value.trim());
    } catch (error) {
        showError(error);
        button.disabled = false;
    }
}

async function deleteFormWithResponses(formId) {
    await ResponseApi.removeAllByFormId(formId);
    await FormApi.remove(formId);
}

/* ===== Inicialização ===== */

function init() {
    renderNavbar("formularios");

    elements.searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        loadForms(elements.searchTitle.value.trim());
    });
    elements.clearSearchButton.addEventListener("click", () => {
        elements.searchTitle.value = "";
        loadForms();
    });
    elements.tableBody.addEventListener("click", handleDeleteClick);

    loadForms();
}

init();
