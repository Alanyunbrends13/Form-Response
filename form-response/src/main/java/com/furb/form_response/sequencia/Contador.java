package com.furb.form_response.sequencia;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document (collection = "contadores")
public class Contador {
    
    @Id
    private String id;

    private long valor;

    public String getId() {
        return id;
    }

    public long getValor() {
        return valor;
    }


}
