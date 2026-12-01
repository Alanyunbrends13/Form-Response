package com.furb.form_response.question;

import org.springframework.data.annotation.Id;

public class Question {
    @Id
    private String id;
    private String pergunta;
    private String tipo;
    private Boolean obrigatoria;

    public String getId() { 
        return id; 
    }

    public String getPergunta() { 
        return pergunta; }

    public void setPergunta(String pergunta) { 
        this.pergunta = pergunta; }

    public String getTipo() { 
        return tipo; }

    public void setTipo(String tipo) { 
        this.tipo = tipo; }

    public Boolean getObrigatoria() { 
        return obrigatoria; }

    public void setObrigatoria(Boolean obrigatoria) { 
        this.obrigatoria = obrigatoria; }
}
