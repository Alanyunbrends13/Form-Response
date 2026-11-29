package com.furb.form_response.form;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

/**
 * FormRepository
 */
public interface FormRepository extends MongoRepository<Form, String> {
    List<Form> findByTituloIgnoraCase(String titulo);
}
