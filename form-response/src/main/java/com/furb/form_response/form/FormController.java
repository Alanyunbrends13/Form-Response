package com.furb.form_response.form;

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
@RequestMapping("/forms")
public class FormController {

    private final FormRepository formRepository;

    public FormController(FormRepository formRepository) {
        this.formRepository = formRepository;
    }

    public FormRepository getFormRepository() {
        return formRepository;
    }

    // Lista todos os formulários
    @GetMapping 
    public List<Form> listarForns(){
        return formRepository.findAll();
    }

    @GetMapping 
    public List<Form> buscarPorTitulo(String titulo){
        return formRepository.findByTituloIgnoraCase(titulo);
    }

    @GetMapping("/{codigo}")
    public ResponseEntity<Form> buscarPorCodigo(@PathVariable String codigo) {
        return formRepository.findByCodigo(codigo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Form> buscarPorId(@PathVariable String id) {
        return formRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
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

    // Deletar formulário pelo Código
    @DeleteMapping("/{codigo}")
    public ResponseEntity<?> deletarPorCodigo(@PathVariable String codigo) {
        formRepository.deleteByCodigo(codigo);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("{id}")
    public ResponseEntity<?> deletarPorId(@PathVariable String id) {
        formRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> atualizarFormulario(@PathVariable String id, @RequestBody FormRequest formRequest) {
        return formRepository.findById(id)
                .map(form -> {
                    if (formRequest.titulo() != null && !formRequest.titulo().isEmpty()) {
                        form.setTitulo(formRequest.titulo());
                    }
                    if (formRequest.descricao() != null && !formRequest.descricao().isEmpty()) {
                        form.setDescricao(formRequest.descricao());
                    }
                    if (formRequest.perguntas() != null && !formRequest.perguntas().isEmpty()) {
                        form.setPerguntas(formRequest.perguntas());
                    }
                    return ResponseEntity.ok(formRepository.save(form));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping ("/{codigo}")
    public ResponseEntity<?> atualizarFormularioPorCodigo(@PathVariable String codigo, @RequestBody FormRequest formRequest) {
        return formRepository.findByCodigo(codigo)
                .map(form -> {
                    if (formRequest.titulo() != null && !formRequest.titulo().isEmpty()) {
                        form.setTitulo(formRequest.titulo());
                    }
                    if (formRequest.descricao() != null && !formRequest.descricao().isEmpty()) {
                        form.setDescricao(formRequest.descricao());
                    }
                    if (formRequest.perguntas() != null && !formRequest.perguntas().isEmpty()) {
                        form.setPerguntas(formRequest.perguntas());
                    }
                    return ResponseEntity.ok(formRepository.save(form));
                })
                .orElse(ResponseEntity.notFound().build());
    }

}
