package com.furb.form_response.sequencia;


import org.springframework.data.mongodb.core.FindAndModifyOptions;
import org.springframework.data.mongodb.core.MongoOperations;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Service;

import com.furb.form_response.contador.Contador;

@Service
public class GeradorSequencia {

    private static final String CAMPO_VALOR = "valor";
    private static final int INCREMENTO = 1;

    private final MongoOperations mongoOperations;

    public GeradorSequencia(MongoOperations mongoOperations) {
        this.mongoOperations = mongoOperations;
    }

    public long proximoValor(String nomeSequencia) {
        Contador contador = mongoOperations.findAndModify(
                filtrarPorNome(nomeSequencia),
                new Update().inc(CAMPO_VALOR, INCREMENTO),
                FindAndModifyOptions.options().returnNew(true).upsert(true),
                Contador.class
        );
        return contador.getValor();
    }

    private Query filtrarPorNome(String nomeSequencia) {
        return Query.query(Criteria.where("_id").is(nomeSequencia));
    }
}
