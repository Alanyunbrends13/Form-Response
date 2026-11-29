package com.furb.form_response.form;

import java.util.List;

import com.furb.form_response.question.Question;

public record FormRequest(
    String titulo,
    String descricao,
    List<Question> perguntas
) {
    
}
