/**
 * Tela para responder um formulário.
 * "?formId=" cria uma nova resposta; "?responseId=" edita uma resposta já enviada.
 */
const requestedFormId = getQueryParam("formId");
const editingResponseId = getQueryParam("responseId");

const FIELD_PREFIX = "pergunta-";

const elements = {
    formCode: document.getElementById("form-code"),
    formTitle: document.getElementById("form-title"),
    formDescription: document.getElementById("form-description"),
    editingInfo: document.getElementById("editing-info"),
    answerForm: document.getElementById("answer-form"),
    questionContainer: document.getElementById("question-container"),
    validationSummary: document.getElementById("validation-summary"),
    cancelLink: document.getElementById("cancel-link"),
    submitButton: document.getElementById("submit-button"),
};

let currentForm = null;
let editingResponse = null;

/* ===== Carregamento ===== */

async function loadPage() {
    try {
        if (editingResponseId) {
            editingResponse = await ResponseApi.findById(editingResponseId);
            currentForm = await FormApi.findById(editingResponse.formId);
            showEditingInfo();
        } else {
            currentForm = await FormApi.findById(requestedFormId);
        }
        renderForm();
    } catch (error) {
        elements.formTitle.textContent = "Formulário não encontrado";
        showError(error);
    }
}

function showEditingInfo() {
    elements.editingInfo.textContent =
        `Editando a resposta ${editingResponse.codigo}, enviada em ${formatDateTime(editingResponse.dataHoraResposta)}.`;
    elements.editingInfo.classList.remove("hidden");
    elements.submitButton.textContent = "Salvar alterações";
    elements.cancelLink.href = pageUrl("respostas", { codigo: currentForm.codigo });
}

/* ===== Renderização ===== */

function renderForm() {
    elements.formCode.textContent = currentForm.codigo ?? "";
    elements.formTitle.textContent = currentForm.titulo;
    elements.formDescription.textContent = currentForm.descricao;
    document.title = `${currentForm.titulo} | FormFlex`;

    const questions = currentForm.perguntas ?? [];
    questions.forEach((question, index) => {
        const savedAnswer = findAnswerForQuestion(editingResponse?.respostas, question, index);
        elements.questionContainer.appendChild(renderQuestion(question, index, savedAnswer));
    });

    elements.answerForm.classList.remove("hidden");
}

function renderQuestion(question, index, savedAnswer) {
    const fieldName = `${FIELD_PREFIX}${index}`;
    const card = document.createElement("section");
    card.className = "card question-card";
    card.dataset.index = index;

    const field = document.createElement("div");
    field.className = "field";

    const label = document.createElement("label");
    label.className = "field-label";
    label.htmlFor = fieldName;
    label.textContent = question.pergunta;
    if (question.obrigatoria) {
        label.insertAdjacentHTML("beforeend", ' <span class="required-mark">*</span>');
    }

    const errorMessage = document.createElement("span");
    errorMessage.className = "field-error hidden";
    errorMessage.textContent = "Esta pergunta é obrigatória.";

    field.append(label, createAnswerInput(fieldName, question, savedAnswer), errorMessage);
    card.appendChild(field);
    return card;
}

/* ===== Leitura e validação ===== */

function readAnswerValue(index) {
    const fieldName = `${FIELD_PREFIX}${index}`;
    const checkedRadio = elements.answerForm.querySelector(`input[name="${fieldName}"]:checked`);
    if (checkedRadio) {
        return checkedRadio.value;
    }

    const input = elements.answerForm.querySelector(`[name="${fieldName}"]:not([type="radio"])`);
    return input ? input.value.trim() : "";
}

function buildAnswers() {
    return currentForm.perguntas.map((question, index) => ({
        perguntaId: question.id,
        pergunta: question.pergunta,
        resposta: readAnswerValue(index),
    }));
}

function findMissingRequiredIndexes(answers) {
    return currentForm.perguntas
        .map((question, index) => (question.obrigatoria && !answers[index].resposta ? index : null))
        .filter((index) => index !== null);
}

function highlightMissingAnswers(missingIndexes) {
    elements.questionContainer.querySelectorAll(".question-card").forEach((card) => {
        const isMissing = missingIndexes.includes(Number(card.dataset.index));
        card.classList.toggle("has-error", isMissing);
        card.querySelector(".field-error").classList.toggle("hidden", !isMissing);
    });
}

function showValidationSummary(missingIndexes) {
    const hasMissing = missingIndexes.length > 0;
    elements.validationSummary.classList.toggle("hidden", !hasMissing);
    if (!hasMissing) {
        elements.validationSummary.innerHTML = "";
        return;
    }

    const items = missingIndexes
        .map((index) => `<li>${escapeHtml(currentForm.perguntas[index].pergunta)}</li>`)
        .join("");
    elements.validationSummary.innerHTML =
        `<strong>Responda as perguntas obrigatórias:</strong><ul class="validation-list">${items}</ul>`;
}

function focusFirstMissing(missingIndexes) {
    const firstCard = elements.questionContainer.querySelector(`[data-index="${missingIndexes[0]}"]`);
    firstCard.scrollIntoView({ behavior: "smooth", block: "center" });
    firstCard.querySelector("input, textarea")?.focus({ preventScroll: true });
}

/* ===== Envio ===== */

async function handleSubmit(event) {
    event.preventDefault();

    const answers = buildAnswers();
    const missingIndexes = findMissingRequiredIndexes(answers);
    highlightMissingAnswers(missingIndexes);
    showValidationSummary(missingIndexes);

    if (missingIndexes.length > 0) {
        focusFirstMissing(missingIndexes);
        showToast("Existem perguntas obrigatórias sem resposta.", "warning");
        return;
    }

    elements.submitButton.disabled = true;
    try {
        await saveResponse(answers);
        window.location.href = pageUrl("respostas", { codigo: currentForm.codigo });
    } catch (error) {
        showError(error);
        elements.submitButton.disabled = false;
    }
}

function saveResponse(answers) {
    const payload = {
        formId: currentForm.id,
        respostas: answers,
        dataHoraResposta: editingResponse ? null : currentLocalDateTime(),
    };

    return editingResponse
        ? ResponseApi.update(editingResponse.id, payload)
        : ResponseApi.create(payload);
}

/* ===== Inicialização ===== */

function init() {
    renderNavbar(editingResponseId ? "respostas" : "formularios");
    elements.answerForm.addEventListener("submit", handleSubmit);

    if (!requestedFormId && !editingResponseId) {
        elements.formTitle.textContent = "Nenhum formulário selecionado";
        showToast("Abra esta tela a partir da lista de formulários.", "warning");
        return;
    }

    loadPage();
}

init();
