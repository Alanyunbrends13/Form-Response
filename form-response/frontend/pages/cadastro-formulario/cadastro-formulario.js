/**
 * Tela de cadastro e edição de formulários.
 * Sem parâmetros cria um novo formulário; com "?id=" edita um existente.
 */
const editingFormId = getQueryParam("id");

const elements = {
    pageTitle: document.getElementById("page-title"),
    pageSubtitle: document.getElementById("page-subtitle"),
    responsesWarning: document.getElementById("responses-warning"),
    formEditor: document.getElementById("form-editor"),
    titulo: document.getElementById("titulo"),
    descricao: document.getElementById("descricao"),
    questionList: document.getElementById("question-list"),
    noQuestions: document.getElementById("no-questions"),
    questionTemplate: document.getElementById("question-template"),
    addQuestionButton: document.getElementById("add-question"),
    formErrors: document.getElementById("form-errors"),
    saveButton: document.getElementById("save-button"),
};

/* ===== Perguntas ===== */

function addQuestion(question = {}) {
    const item = elements.questionTemplate.content.firstElementChild.cloneNode(true);

    item.dataset.questionId = question.id || generateId();
    fillTypeOptions(item.querySelector('[data-field="tipo"]'), question.tipo);
    item.querySelector('[data-field="pergunta"]').value = question.pergunta ?? "";
    item.querySelector('[data-field="obrigatoria"]').checked = Boolean(question.obrigatoria);

    elements.questionList.appendChild(item);
    updateEmptyState();
    return item;
}

function fillTypeOptions(select, selectedType = DEFAULT_QUESTION_TYPE) {
    Object.entries(QUESTION_TYPES).forEach(([value, { label }]) => {
        select.add(new Option(label, value, false, value === selectedType));
    });
}

function handleQuestionAction(event) {
    const button = event.target.closest("[data-action]");
    if (!button) {
        return;
    }

    const item = button.closest(".question-item");
    const actions = {
        "remove": () => item.remove(),
        "move-up": () => item.previousElementSibling?.before(item),
        "move-down": () => item.nextElementSibling?.after(item),
    };

    actions[button.dataset.action]();
    updateEmptyState();
}

function updateEmptyState() {
    const hasQuestions = elements.questionList.children.length > 0;
    elements.noQuestions.classList.toggle("hidden", hasQuestions);
}

function readQuestions() {
    return [...elements.questionList.children].map((item) => ({
        id: item.dataset.questionId,
        pergunta: item.querySelector('[data-field="pergunta"]').value.trim(),
        tipo: item.querySelector('[data-field="tipo"]').value,
        obrigatoria: item.querySelector('[data-field="obrigatoria"]').checked,
    }));
}

/* ===== Validação ===== */

function buildFormPayload() {
    return {
        titulo: elements.titulo.value.trim(),
        descricao: elements.descricao.value.trim(),
        perguntas: readQuestions(),
    };
}

function validateForm(payload) {
    const errors = [];

    if (!payload.titulo) {
        errors.push("Informe o título do formulário.");
    }
    if (!payload.descricao) {
        errors.push("Informe a descrição do formulário.");
    }
    if (payload.perguntas.length === 0) {
        errors.push("Adicione pelo menos uma pergunta.");
    }
    payload.perguntas.forEach((question, index) => {
        if (!question.pergunta) {
            errors.push(`A pergunta ${index + 1} está sem texto.`);
        }
    });

    return errors;
}

function showFormErrors(errors) {
    const hasErrors = errors.length > 0;
    elements.formErrors.classList.toggle("hidden", !hasErrors);
    elements.formErrors.innerHTML = hasErrors
        ? `<ul class="form-errors-list">${errors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}</ul>`
        : "";
}

/* ===== Salvar ===== */

async function handleSubmit(event) {
    event.preventDefault();

    const payload = buildFormPayload();
    const errors = validateForm(payload);
    showFormErrors(errors);
    if (errors.length > 0) {
        return;
    }

    elements.saveButton.disabled = true;
    try {
        await saveForm(payload);
        window.location.href = pageUrl("formularios");
    } catch (error) {
        showError(error);
        elements.saveButton.disabled = false;
    }
}

function saveForm(payload) {
    return editingFormId
        ? FormApi.update(editingFormId, payload)
        : FormApi.create(payload);
}

/* ===== Modo edição ===== */

async function loadFormForEditing() {
    elements.pageTitle.textContent = "Editar formulário";
    elements.pageSubtitle.textContent = "Altere o título, a descrição ou as perguntas do formulário.";

    try {
        const form = await FormApi.findById(editingFormId);
        elements.pageTitle.textContent = `Editar formulário ${form.codigo ?? ""}`.trim();
        elements.titulo.value = form.titulo ?? "";
        elements.descricao.value = form.descricao ?? "";
        (form.perguntas ?? []).forEach(addQuestion);
        await warnIfFormHasResponses(form.id);
    } catch (error) {
        showError(error);
    }
}

async function warnIfFormHasResponses(formId) {
    const responses = await ResponseApi.listByFormId(formId);
    if (responses.length === 0) {
        return;
    }

    elements.responsesWarning.textContent =
        `Este formulário já possui ${responses.length} resposta(s) registrada(s). ` +
        "As respostas existentes mantêm o texto da pergunta no momento em que foram enviadas.";
    elements.responsesWarning.classList.remove("hidden");
}

/* ===== Inicialização ===== */

function init() {
    renderNavbar(editingFormId ? "formularios" : "cadastro-formulario");

    elements.addQuestionButton.addEventListener("click", () => {
        addQuestion().querySelector('[data-field="pergunta"]').focus();
    });
    elements.questionList.addEventListener("click", handleQuestionAction);
    elements.formEditor.addEventListener("submit", handleSubmit);

    if (editingFormId) {
        loadFormForEditing();
    } else {
        addQuestion();
    }
}

init();
