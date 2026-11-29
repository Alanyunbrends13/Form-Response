package com.furb.form_response.response;

import java.time.LocalDateTime;
import java.util.List;

import com.furb.form_response.answer.Answer;

public record ResponseRequest(
    List<Answer> respostas,
    LocalDateTime dataHoraResposta,
    String formId
) {}
