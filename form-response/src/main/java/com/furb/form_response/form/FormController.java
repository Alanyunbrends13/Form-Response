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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/forms")
public class FormController {

    private final FormRepository formRepository;

    public FormController(FormRepository formRepository) {
        this.formRepository = formRepository;
    }

    // Lista todos os formulários
    @GetMapping
    public List<Form> listarForms() {
        return formRepository.findAll();
    }

    // GET /forms/buscar?titulo=...
    @GetMapping("/buscar")
    public List<Form> buscarPorTitulo(@RequestParam String titulo) {
        return formRepository.findByTituloContainingIgnoreCase(titulo);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Form> buscarPorId(@PathVariable String id) {
        return formRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/codigo/{codigo}")
    public ResponseEntity<Form> buscarPorCodigo(@PathVariable String codigo) {
        return formRepository.findByCodigo(codigo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> cadastrar(@RequestBody FormRequest formRequest) {
        if (isBlank(formRequest.titulo()) || isBlank(formRequest.descricao()) || isEmpty(formRequest.perguntas())) {
            return ResponseEntity.badRequest().body("Todos os campos são obrigatórios.");
        }

        Form form = new Form();
        form.setTitulo(formRequest.titulo());
        form.setDescricao(formRequest.descricao());
        form.setPerguntas(formRequest.perguntas());

        return ResponseEntity.ok(formRepository.save(form));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Form> atualizarPorId(@PathVariable String id, @RequestBody FormRequest formRequest) {
        return formRepository.findById(id)
                .map(form -> ResponseEntity.ok(aplicarAlteracoes(form, formRequest)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/codigo/{codigo}")
    public ResponseEntity<Form> atualizarPorCodigo(@PathVariable String codigo, @RequestBody FormRequest formRequest) {
        return formRepository.findByCodigo(codigo)
                .map(form -> ResponseEntity.ok(aplicarAlteracoes(form, formRequest)))
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPorId(@PathVariable String id) {
        formRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/codigo/{codigo}")
    public ResponseEntity<Void> deletarPorCodigo(@PathVariable String codigo) {
        formRepository.deleteByCodigo(codigo);
        return ResponseEntity.ok().build();
    }

    // Atualiza apenas os campos informados na requisição
    private Form aplicarAlteracoes(Form form, FormRequest formRequest) {
        if (!isBlank(formRequest.titulo())) {
            form.setTitulo(formRequest.titulo());
        }
        if (!isBlank(formRequest.descricao())) {
            form.setDescricao(formRequest.descricao());
        }
        if (!isEmpty(formRequest.perguntas())) {
            form.setPerguntas(formRequest.perguntas());
        }
        return formRepository.save(form);
    }

    private static boolean isBlank(String valor) {
        return valor == null || valor.isBlank();
    }

    private static boolean isEmpty(List<?> lista) {
        return lista == null || lista.isEmpty();
    }
}
