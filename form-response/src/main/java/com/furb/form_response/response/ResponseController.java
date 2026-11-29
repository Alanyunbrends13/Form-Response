package com.furb.form_response.response;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController 
@RequestMapping ("/responses")
public class ResponseController {

    private final ResponseRepository responseRepository;

    public ResponseController(ResponseRepository responseRepository) {
        this.responseRepository = responseRepository;
    }

    public ResponseRepository getResponseRepository() {
        return responseRepository;
    }

    @GetMapping
    public List<Response> listaResponses(){
        return responseRepository.findAll();
    } 

    @GetMapping ("/form/{formId}")
    public List<Response> listaResponsesPorFormId(@PathVariable String formId){
        return responseRepository.findByFormId(formId);
    }

    @GetMapping ("/codigo/{codigo}")
    public ResponseEntity<Response> buscaResponsePorCodigo(@PathVariable String codigo){
        return responseRepository.findByCodigo(codigo)
                .map(response -> ResponseEntity.ok(response))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping ("/{id}")
    public ResponseEntity<Response> buscaResponsePorId(@PathVariable String id){
        return responseRepository.findById(id)
                .map(response -> ResponseEntity.ok(response))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping 
    public ResponseEntity<?> cadastrarResponse(@RequestBody ResponseRequest responseRequest){

        Response response = new Response();

        if(responseRequest.respostas() == null || responseRequest.respostas().isEmpty() ||
           responseRequest.dataHoraResposta() == null ||
           responseRequest.formId() == null || responseRequest.formId().isEmpty()) {
            return ResponseEntity.badRequest().body("Todos os campos são obrigatórios.");
        }

        response.setRespostas(responseRequest.respostas());
        response.setDataHoraResposta(responseRequest.dataHoraResposta());
        response.setFormId(responseRequest.formId());

        return ResponseEntity.ok(responseRepository.save(response));       

    }

    // Atualiza as respostas de um Response existente, mantendo id, código e formulário
    @PutMapping ("/{id}")
    public ResponseEntity<?> atualizarResponse(@PathVariable String id, @RequestBody ResponseRequest responseRequest){
        if (responseRequest.respostas() == null || responseRequest.respostas().isEmpty()) {
            return ResponseEntity.badRequest().body("As respostas são obrigatórias.");
        }

        return responseRepository.findById(id)
                .map(response -> {
                    response.setRespostas(responseRequest.respostas());
                    if (responseRequest.dataHoraResposta() != null) {
                        response.setDataHoraResposta(responseRequest.dataHoraResposta());
                    }
                    return ResponseEntity.ok(responseRepository.save(response));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Deleta pelo ID do Response
    @DeleteMapping ("/{id}")
    public ResponseEntity<?> deletarResponse(@PathVariable String id){
        return responseRepository.findById(id)
                .map(response -> {
                    responseRepository.delete(response);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Deleta todos os Responses de um Formulário pelo ID do Formulário
    @DeleteMapping ("/form/{formId}")
    public ResponseEntity<?> deletarResponsesPorFormId(@PathVariable String formId){
        List<Response> responses = responseRepository.findByFormId(formId);
        if (responses.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        responseRepository.deleteByFormId(formId);
        return ResponseEntity.ok().build();
    }

    // Deleta um Response, baseado no código do Form e no código do Response
    @DeleteMapping ("/form/{formId}/codigo/{codigo}")
    public ResponseEntity<?> deletarResponsePorFormIdECodigo(@PathVariable String formId, @PathVariable String codigo){
        return responseRepository.findByFormIdAndCodigo(formId, codigo)
                .map(response -> {
                    responseRepository.delete(response);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Deleta um Response, baseado no código do Form e no Id do Response
    @DeleteMapping ("/form/{formId}/{id}")
    public ResponseEntity<?> deletarResponsePorFormIdEId(@PathVariable String formId, @PathVariable String id){
        return responseRepository.findById(id)
                .filter(response -> response.getFormId().equals(formId))
                .map(response -> {
                    responseRepository.delete(response);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
