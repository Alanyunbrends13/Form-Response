package com.furb.form_response.form;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import com.furb.form_response.question.Question;
import com.furb.form_response.sequencia.Sequencia;

@Document(collection = "forms")
public class Form implements Sequencia{
    @Id
    private String id;
    private String titulo;
    private String descricao;
    private List<Question> perguntas;
    private static final String PREFIXO = "FRM";
    
    @Indexed (unique = true)
    private String codigo;

    public String getId() 
    { 
        return id; 
    }

    public String getTitulo() { 
        return titulo; }
        
    public void setTitulo(String titulo) { 
        this.titulo = titulo; }

    public String getDescricao() { 
        return descricao; }

    public void setDescricao(String descricao) { 
        this.descricao = descricao; }

    public List<Question> getPerguntas() { 
        return perguntas; }
        
    public void setPerguntas(List<Question> perguntas) { 
        this.perguntas = perguntas; }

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
