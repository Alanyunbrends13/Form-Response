package com.furb.form_response.answer;

public class Answer {
    private String perguntaId;
    private String pergunta;
    private String resposta;

    public String getPerguntaId() 
    { 
        return perguntaId;        
    }


    public void setPerguntaId(String perguntaId) 
    { 
        this.perguntaId = perguntaId; 
    }
    
    public String getPergunta() 
    { 
        return pergunta; 
    }

    public void setPergunta(String pergunta) 
    { 
        this.pergunta = pergunta; 
    
    }
    public String getResposta() 
    { 
        return resposta; 
    }
    
    public void setResposta(String resposta) 
    { 
        this.resposta = resposta; 
    }
}
