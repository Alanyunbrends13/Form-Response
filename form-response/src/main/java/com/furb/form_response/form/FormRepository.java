package com.furb.form_response.form;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

/**
 * FormRepository
 */
public interface FormRepository extends MongoRepository<Form, String> {
    List<Form> findByTituloContainingIgnoreCase(String titulo);

    Optional<Form> findByCodigo(String codigo);

    Optional<Form> deleteByCodigo(String codigo);
}
