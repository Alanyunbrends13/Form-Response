package com.furb.form_response.form;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController 
@RequestMapping("/forms")
public class FormController {

    private final FormRepository formRepository;

    public FormController(FormRepository formRepository) {
        this.formRepository = formRepository;
    }

    public FormRepository getFormRepository() {
        return formRepository;
    }

    @GetMapping 
    public List<Form> listar(){
        return formRepository.findAll();
    }

    @PostMapping // request é baseado na Classe, ao invés de uma classe Request
    public ResponseEntity<?> cadastrar(@RequestBody FormRequest formRequest){

        Form form = new Form();

        if(formRequest.titulo() == null || formRequest.titulo().isEmpty() ||
           formRequest.descricao() == null || formRequest.descricao().isEmpty() ||
           formRequest.perguntas() == null || formRequest.perguntas().isEmpty()) {
            return ResponseEntity.badRequest().body("Todos os campos são obrigatórios.");
        }

        form.setTitulo(formRequest.titulo());
        form.setDescricao(formRequest.descricao());
        form.setPerguntas(formRequest.perguntas());

        return ResponseEntity.ok(formRepository.save(form));

    }

}
