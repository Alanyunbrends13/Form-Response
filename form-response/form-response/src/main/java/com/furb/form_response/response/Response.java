package com.furb.form_response.response;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import com.furb.form_response.answer.Answer;
import com.furb.form_response.sequencia.Sequencia;

@Document(collection = "responses")
public class Response implements Sequencia{
    @Id
    private String id;
    private String formId;
    private LocalDateTime dataHoraResposta;
    private List<Answer> respostas;

    @Indexed (unique = true)
    private String codigo;

    private static final String PREFIXO = "RSP";

    public String getId() { 
        return id; }

    public String getFormId() { 
        return formId; }
    public void setFormId(String formId) { 
        this.formId = formId; }

    public LocalDateTime getDataHoraResposta() { 
        return dataHoraResposta; }

    public void setDataHoraResposta(LocalDateTime dataHoraResposta) { 
        this.dataHoraResposta = dataHoraResposta; }

    public List<Answer> getRespostas() { 
        return respostas; }
        
    public void setRespostas(List<Answer> respostas) { 
        this.respostas = respostas; }

    @Override
    public String getPrefixo() {
        return PREFIXO;
    }

    @Override
    public String getCodigo() {
        return codigo;
    }

    @Override
    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }
}
