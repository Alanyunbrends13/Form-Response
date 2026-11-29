/**
 * Cliente HTTP da API form-response.
 * Centraliza todas as chamadas ao backend para que as telas não conheçam URLs.
 */
const FALLBACK_API_URL = "http://localhost:8080";

/**
 * Quando a página é servida pelo backend (http://<IP>:<porta>/), a API está na mesma origem.
 * Aberta direto do disco (file://), usa o endereço local padrão.
 */
function resolveApiBaseUrl() {
    const isServedOverHttp = window.location.protocol.startsWith("http");
    return isServedOverHttp ? window.location.origin : FALLBACK_API_URL;
}

const API_BASE_URL = resolveApiBaseUrl();

const HTTP_NOT_FOUND = 404;

class ApiError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

async function request(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!response.ok) {
        const message = await response.text();
        throw new ApiError(response.status, message || `Erro HTTP ${response.status}`);
    }

    return parseBody(response);
}

async function parseBody(response) {
    const text = await response.text();
    return text ? JSON.parse(text) : null;
}

function toJsonBody(method, data) {
    return { method, body: JSON.stringify(data) };
}

const FormApi = {
    listAll: () => request("/forms"),

    searchByTitle: (titulo) => request(`/forms/buscar?titulo=${encodeURIComponent(titulo)}`),

    findById: (id) => request(`/forms/${encodeURIComponent(id)}`),

    findByCode: (codigo) => request(`/forms/codigo/${encodeURIComponent(codigo)}`),

    create: (form) => request("/forms", toJsonBody("POST", form)),

    update: (id, form) => request(`/forms/${encodeURIComponent(id)}`, toJsonBody("PUT", form)),

    remove: (id) => request(`/forms/${encodeURIComponent(id)}`, { method: "DELETE" }),
};

const ResponseApi = {
    listByFormId: (formId) => request(`/responses/form/${encodeURIComponent(formId)}`),

    findById: (id) => request(`/responses/${encodeURIComponent(id)}`),

    create: (response) => request("/responses", toJsonBody("POST", response)),

    update: (id, response) => request(`/responses/${encodeURIComponent(id)}`, toJsonBody("PUT", response)),

    remove: (id) => request(`/responses/${encodeURIComponent(id)}`, { method: "DELETE" }),

    /** Remove todas as respostas do formulário; não ter respostas não é erro. */
    removeAllByFormId: async (formId) => {
        try {
            await request(`/responses/form/${encodeURIComponent(formId)}`, { method: "DELETE" });
        } catch (error) {
            if (error.status !== HTTP_NOT_FOUND) {
                throw error;
            }
        }
    },
};
