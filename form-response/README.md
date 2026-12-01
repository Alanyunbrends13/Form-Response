# Form-Response (FormFlex)

## 🎯 Objetivo da aplicação

O **FormFlex** é uma aplicação web para **criar formulários personalizados e coletar respostas**, desenvolvida como trabalho final da disciplina de **Banco de Dados Avançado** (FURB).

A proposta é explorar na prática um banco de dados **NoSQL orientado a documentos (MongoDB)**, modelando formulários e respostas como documentos JSON com objetos embutidos, em vez de tabelas relacionais com junções. Com o sistema é possível:

- Cadastrar formulários com título, descrição e uma lista de perguntas de tipos variados;
- Listar, buscar, editar e excluir os formulários cadastrados;
- Responder um formulário pelo navegador;
- Consultar, editar e excluir as respostas recebidas por formulário.

## ⚙️ Funcionamento do sistema

### Arquitetura

O projeto é dividido em duas partes, entregues juntas por um único servidor:

| Camada | Pasta | Descrição |
|---|---|---|
| **Backend (API REST)** | [`form-response/`](form-response) | Aplicação Spring Boot que expõe os endpoints `/forms` e `/responses` e persiste os dados no MongoDB. |
| **Frontend** | [`frontend/`](frontend) | Páginas em HTML, CSS e JavaScript puro que consomem a API. Durante o build, o Maven empacota essa pasta como conteúdo estático do Spring Boot. |

Por padrão o servidor escuta em `0.0.0.0:8080`, ou seja, a aplicação pode ser acessada tanto em `http://localhost:8080` quanto por outros dispositivos da mesma rede em `http://<IP-da-máquina>:8080`. O endereço e a porta podem ser alterados pelas variáveis de ambiente `FORMFLEX_HOST` e `FORMFLEX_PORT`.

### Modelo de dados (MongoDB)

O banco `formflex` possui três coleções:

- **`forms`** — cada documento é um formulário com `titulo`, `descricao` e a lista `perguntas` **embutida** no próprio documento. Cada pergunta (`Question`) possui o texto, o `tipo` e se é `obrigatoria`.
- **`responses`** — cada documento é um envio de respostas, contendo o `formId` do formulário respondido, a `dataHoraResposta` e a lista `respostas` **embutida** (`Answer`: id da pergunta, texto da pergunta e resposta).
- **`contadores`** — guarda o último valor da sequência de cada prefixo, usada para gerar códigos legíveis.

**Códigos sequenciais:** além do `_id` gerado pelo MongoDB, cada formulário e resposta recebe um código único e legível (`FRM-000001`, `RSP-000001`, …). Antes de salvar um documento novo, um *listener* do Spring Data intercepta o evento e incrementa atomicamente o contador da coleção `contadores` (`findAndModify` com `$inc` e `upsert`), garantindo que não haja códigos repetidos.

### Tipos de pergunta suportados

| Tipo | Campo exibido |
|---|---|
| `TEXTO` | Texto curto |
| `PARAGRAFO` | Texto longo |
| `NUMERO` | Número |
| `DATA` | Data |
| `SIM_NAO` | Sim / Não |

### Fluxo de uso

1. **Cadastro de formulário** — o usuário informa título, descrição e adiciona as perguntas. A API valida os campos obrigatórios e grava o formulário, gerando seu código `FRM-...`.
2. **Listagem de formulários** — exibe todos os formulários, com busca por título e ações para responder, editar ou excluir.
3. **Responder formulário** — a tela monta os campos conforme o tipo de cada pergunta; ao enviar, é gravado um documento em `responses` vinculado ao formulário, com data/hora e código `RSP-...`.
4. **Respostas** — lista as respostas de todos os formulários, permitindo consultar, editar ou excluir cada envio.

### Principais endpoints

**Formulários — `/forms`**

| Método | Rota | Descrição |
|---|---|---|
| GET | `/forms` | Lista todos os formulários |
| GET | `/forms/buscar?titulo=` | Busca por título (sem diferenciar maiúsculas) |
| GET | `/forms/{id}` · `/forms/codigo/{codigo}` | Busca por id ou código |
| POST | `/forms` | Cadastra um formulário |
| PUT | `/forms/{id}` · `/forms/codigo/{codigo}` | Atualiza um formulário |
| DELETE | `/forms/{id}` · `/forms/codigo/{codigo}` | Exclui um formulário |

**Respostas — `/responses`**

| Método | Rota | Descrição |
|---|---|---|
| GET | `/responses` | Lista todas as respostas |
| GET | `/responses/form/{formId}` | Lista as respostas de um formulário |
| GET | `/responses/{id}` · `/responses/codigo/{codigo}` | Busca por id ou código |
| POST | `/responses` | Registra uma resposta |
| PUT | `/responses/{id}` | Atualiza uma resposta |
| DELETE | `/responses/{id}` | Exclui uma resposta |
| DELETE | `/responses/form/{formId}` | Exclui todas as respostas de um formulário |
| DELETE | `/responses/form/{formId}/codigo/{codigo}` · `/responses/form/{formId}/{id}` | Exclui uma resposta de um formulário |

### Como executar

Pré-requisitos: **JDK 25** e **MongoDB** rodando em `mongodb://localhost:27017`.

```powershell
cd form-response
.\mvnw.cmd spring-boot:run
```

Depois, acesse `http://localhost:8080` no navegador.

---

## 🛠️ Tecnologias

![Java](https://img.shields.io/badge/Java_25-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Spring Data MongoDB](https://img.shields.io/badge/Spring_Data_MongoDB-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
