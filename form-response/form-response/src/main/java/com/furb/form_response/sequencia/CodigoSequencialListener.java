package com.furb.form_response.sequencia;


import org.springframework.data.mongodb.core.mapping.event.AbstractMongoEventListener;
import org.springframework.data.mongodb.core.mapping.event.BeforeConvertEvent;
import org.springframework.stereotype.Component;

@Component
public class CodigoSequencialListener extends AbstractMongoEventListener<Sequencia> {

    private static final String FORMATO_CODIGO = "%s-%06d";

    private final GeradorSequencia geradorSequencia;

    public CodigoSequencialListener(GeradorSequencia geradorSequencia) {
        this.geradorSequencia = geradorSequencia;
    }

    @Override
    public void onBeforeConvert(BeforeConvertEvent<Sequencia> evento) {
        Sequencia documento = evento.getSource();
        if (possuiCodigo(documento)) {
            return;
        }
        documento.setCodigo(gerarCodigo(documento.getPrefixo()));
    }

    private boolean possuiCodigo(Sequencia documento) {
        return documento.getCodigo() != null;
    }

    private String gerarCodigo(String prefixo) {
        long numero = geradorSequencia.proximoValor(prefixo);
        return String.format(FORMATO_CODIGO, prefixo, numero);
    }
}
