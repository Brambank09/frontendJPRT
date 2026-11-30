package id.jprt.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

@MappedSuperclass
public abstract class BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @JsonIgnore
    @Lob
    @Column(columnDefinition = "LONGBLOB")
    public byte[] mediaData;

    @JsonIgnore
    public String mediaType;

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    public boolean getHasMedia() {
        return (mediaType != null && !mediaType.isBlank()) || (mediaData != null && mediaData.length > 0);
    }
}
