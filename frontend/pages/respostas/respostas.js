/**
 * Tela de respostas: filtra pelo código do formulário e lista as respostas
 * em uma tabela (uma coluna por pergunta), com opções de editar e excluir.
 */
const elements = {
    filterForm: document.getElementById("filter-form"),
    formCode: document.getElementById("form-code"),
    formCodeOptions: document.getElementById("form-code-options"),
    summary: document.getElementById("form-summary"),
    summaryCode: document.getElementById("summary-code"),
    summaryTitle: document.getElementById("summary-title"),
    summaryDescription: document.getElementById("summary-description"),
    summaryCount: document.getElementById("summary-count"),
    newResponseLink: document.getElementById("new-response-link"),
    deleteAllButton: document.getElementById("delete-all-button"),
    responsesSection: document.getElementById("responses-section"),
    responsesHead: document.getElementById("responses-head"),
    responsesBody: document.getElementById("responses-body"),
    status: document.getElementById("responses-status"),
};

let currentForm = null;

/* ===== Sugestões de código ===== */

async function loadFormCodeOptions() {
    try {
        const forms = await FormApi.listAll();
        elements.formCodeOptions.innerHTML = forms
            .map((form) => `<option value="${escapeHtml(form.codigo)}">${escapeHtml(form.titulo)}</option>`)
            .join("");
    } catch (error) {
        showError(error);
    }
}

/* ===== Filtro ===== */

async function filterByFormCode(code) {
    resetResults();
    if (!code) {
        showStatus("Informe o código de um formulário para ver as respostas.");
        return;
    }

    setLoading(elements.status);
    try {
        currentForm = await FormApi.findByCode(code);
        updateUrl(code);
        await loadResponses();
    } catch (error) {
        handleFilterError(error, code);
    }
}

function handleFilterError(error, code) {
    if (error.status === HTTP_NOT_FOUND) {
        showStatus(`Nenhum formulário encontrado com o código "${code}".`);
        return;
    }
    showStatus("");
    showError(error);
}

async function loadResponses() {
    const responses = await ResponseApi.listByFormId(currentForm.id);
    renderSummary(responses.length);
    renderResponses(responses);
}

function updateUrl(code) {
    const url = new URL(window.location.href);
    url.searchParams.set("codigo", code);
    history.replaceState(null, "", url);
}

/* ===== Renderização ===== */

function resetResults() {
    currentForm = null;
    elements.summary.classList.add("hidden");
    elements.responsesSection.classList.add("hidden");
    elements.responsesHead.innerHTML = "";
    elements.responsesBody.innerHTML = "";
}

function showStatus(message) {
    elements.status.innerHTML = message ? `<p class="empty-state">${escapeHtml(message)}</p>` : "";
}

function renderSummary(responseCount) {
    elements.summaryCode.textContent = currentForm.codigo;
    elements.summaryTitle.textContent = currentForm.titulo;
    elements.summaryDescription.textContent = currentForm.descricao;
    elements.summaryCount.textContent = `${responseCount} resposta(s)`;
    elements.newResponseLink.href = pageUrl("responder-formulario", { formId: currentForm.id });
    elements.deleteAllButton.disabled = responseCount === 0;
    elements.summary.classList.remove("hidden");
}

function renderResponses(responses) {
    if (responses.length === 0) {
        showStatus("Este formulário ainda não possui respostas.");
        return;
    }

    const questions = currentForm.perguntas ?? [];
    elements.responsesHead.innerHTML = renderHeaderRow(questions);
    elements.responsesBody.innerHTML = sortByMostRecent(responses)
        .map((response) => renderResponseRow(response, questions))
        .join("");

    showStatus("");
    elements.responsesSection.classList.remove("hidden");
}

function sortByMostRecent(responses) {
    return [...responses].sort((a, b) =>
        String(b.dataHoraResposta).localeCompare(String(a.dataHoraResposta))
    );
}

function renderHeaderRow(questions) {
    const questionHeaders = questions
        .map((question) => `<th>${escapeHtml(question.pergunta)}</th>`)
        .join("");

    return `
        <tr>
            <th>Código</th>
            <th>Data / hora</th>
            ${questionHeaders}
            <th class="sticky-actions">Ações</th>
        </tr>
    `;
}

function renderResponseRow(response, questions) {
    const answerCells = questions
        .map((question, index) => renderAnswerCell(findAnswerForQuestion(response.respostas, question, index)))
        .join("");

    return `
        <tr>
            <td class="response-code">${escapeHtml(response.codigo)}</td>
            <td class="date-cell">${escapeHtml(formatDateTime(response.dataHoraResposta))}</td>
            ${answerCells}
            <td class="sticky-actions">
                <div class="actions">
                    <a class="btn btn-secondary btn-small" href="${pageUrl("responder-formulario", { responseId: response.id })}">Editar</a>
                    <button type="button" class="btn btn-danger btn-small"
                            data-delete-id="${escapeHtml(response.id)}"
                            data-delete-code="${escapeHtml(response.codigo)}">Excluir</button>
                </div>
            </td>
        </tr>
    `;
}

function renderAnswerCell(answer) {
    return answer
        ? `<td>${escapeHtml(answer)}</td>`
        : '<td class="answer-empty">—</td>';
}

/* ===== Remoção ===== */

async function handleDeleteClick(event) {
    const button = event.target.closest("[data-delete-id]");
    if (!button || !confirm(`Excluir a resposta ${button.dataset.deleteCode}?`)) {
        return;
    }

    button.disabled = true;
    try {
        await ResponseApi.remove(button.dataset.deleteId);
        showToast("Resposta removida.");
        await reloadCurrentForm();
    } catch (error) {
        showError(error);
        button.disabled = false;
    }
}

async function handleDeleteAll() {
    const confirmed = confirm(`Excluir TODAS as respostas do formulário ${currentForm.codigo}?`);
    if (!confirmed) {
        return;
    }

    try {
        await ResponseApi.removeAllByFormId(currentForm.id);
        showToast("Todas as respostas foram removidas.");
        await reloadCurrentForm();
    } catch (error) {
        showError(error);
    }
}

function reloadCurrentForm() {
    return filterByFormCode(currentForm.codigo);
}

/* ===== Inicialização ===== */

function init() {
    renderNavbar("respostas");

    elements.filterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        filterByFormCode(elements.formCode.value.trim().toUpperCase());
    });
    elements.responsesBody.addEventListener("click", handleDeleteClick);
    elements.deleteAllButton.addEventListener("click", handleDeleteAll);

    loadFormCodeOptions();

    const initialCode = getQueryParam("codigo");
    if (initialCode) {
        elements.formCode.value = initialCode;
        filterByFormCode(initialCode);
    } else {
        showStatus("Informe o código de um formulário para ver as respostas.");
    }
}

init();
