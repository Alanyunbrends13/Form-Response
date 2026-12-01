/**
 * Tipos de pergunta suportados e como cada um é renderizado na tela de resposta.
 * O valor "tipo" é gravado no backend como texto livre (Question.tipo).
 */
const QUESTION_TYPES = {
    TEXTO: { label: "Texto curto" },
    PARAGRAFO: { label: "Parágrafo" },
    NUMERO: { label: "Número" },
    DATA: { label: "Data" },
    SIM_NAO: { label: "Sim / Não" },
};

const DEFAULT_QUESTION_TYPE = "TEXTO";
const YES_NO_OPTIONS = ["Sim", "Não"];

function getQuestionTypeLabel(tipo) {
    return QUESTION_TYPES[tipo]?.label ?? tipo ?? "-";
}

/**
 * Encontra a resposta de uma pergunta dentro da lista de respostas de um envio.
 * Procura pelo id da pergunta, depois pelo texto e, por fim, pela posição.
 */
function findAnswerForQuestion(answers = [], question, index) {
    const answer =
        answers.find(({ perguntaId }) => question.id && perguntaId === question.id) ??
        answers.find(({ pergunta }) => pergunta === question.pergunta) ??
        answers[index];
    return answer?.resposta ?? "";
}

/**
 * Cria o campo de entrada adequado ao tipo da pergunta.
 * @param {string} fieldName nome único do campo no formulário
 * @param {object} question pergunta vinda da API
 * @param {string} currentValue valor já respondido (modo edição)
 */
function createAnswerInput(fieldName, question, currentValue = "") {
    switch (question.tipo) {
        case "PARAGRAFO":
            return createTextArea(fieldName, currentValue);
        case "NUMERO":
            return createInput(fieldName, "number", currentValue);
        case "DATA":
            return createInput(fieldName, "date", currentValue);
        case "SIM_NAO":
            return createYesNoGroup(fieldName, currentValue);
        default:
            return createInput(fieldName, "text", currentValue);
    }
}

function createInput(fieldName, type, value) {
    const input = document.createElement("input");
    input.type = type;
    input.name = fieldName;
    input.id = fieldName;
    input.className = "input";
    input.value = value;
    return input;
}

function createTextArea(fieldName, value) {
    const textArea = document.createElement("textarea");
    textArea.name = fieldName;
    textArea.id = fieldName;
    textArea.className = "input";
    textArea.rows = 4;
    textArea.value = value;
    return textArea;
}

function createYesNoGroup(fieldName, value) {
    const group = document.createElement("div");
    group.className = "radio-group";
    group.id = fieldName;

    YES_NO_OPTIONS.forEach((option) => {
        const label = document.createElement("label");
        label.className = "radio-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = fieldName;
        radio.value = option;
        radio.checked = option === value;

        label.append(radio, document.createTextNode(option));
        group.appendChild(label);
    });

    return group;
}
