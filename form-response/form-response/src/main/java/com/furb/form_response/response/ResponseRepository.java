package com.furb.form_response.response;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

/**
 * ResponseRepository
 */
public interface ResponseRepository extends MongoRepository<Response, String> {
    List<Response> findByFormId(String formId);

    void deleteByFormId(String formId);

    Optional<Response> findByCodigo(String codigo);

    Optional<Response> findByFormIdAndCodigo(String formId, String codigo);
}
