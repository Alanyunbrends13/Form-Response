import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * Form
 */
@Document (collection = "forms")
public class Form {
    
    @Id 
    private String id;

    private String titulo;
    private String descricao;
    private List<Question> perguntas;
    
    public String getId() {
        return id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }
    
    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public List<Question> getPerguntas() {
        return perguntas;
    }

    public void setPerguntas(List<Question> perguntas) {
        this.perguntas = perguntas;
    }   

}