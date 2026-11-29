import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document (collection = "responses")
public class Response {
    
    @Id 
    private String id;

    private String formId;
    private LocalDateTime dataHoraResposta;
    private List<Answer> respostas;

    public String getId() {
        return id;
    }

    public String getFormId() {
        return formId;
    }

    public void setFormId(String formId) {
        this.formId = formId;
    }

    public LocalDateTime getDataHoraResposta() {
        return dataHoraResposta;
    }

    public void setDataHoraResposta(LocalDateTime dataHoraResposta) {
        this.dataHoraResposta = dataHoraResposta;
    }

    public List<Answer> getRespostas() {
        return respostas;
    }

    public void setRespostas(List<Answer> respostas) {
        this.respostas = respostas;
    }
}
