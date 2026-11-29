package com.furb.form_response.response;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.furb.form_response.answer.Answer;

@Document(collection = "responses")
public class Response {
    @Id
    private String id;
    private String formId;
    private LocalDateTime dataHoraResposta;
    private List<Answer> respostas;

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
}
