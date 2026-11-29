package id.jprt.model;
import jakarta.persistence.*; import com.fasterxml.jackson.annotation.JsonIgnore;
@MappedSuperclass public abstract class BaseEntity { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @JsonIgnore @Lob @Column(columnDefinition="LONGBLOB") public byte[] mediaData; @JsonIgnore public String mediaType; }
