package id.jprt.model;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
@Entity @Table(name="drivers") public class Driver extends BaseEntity {
 public String name;
 public String nickname;
 public String number;
 public String role;
 public String country;
 public Integer joinedYear;
 public Integer wins;
 public Integer podiums;
 public Integer poles;
 public String imageUrl;
 public String carImageUrl;
 @JsonIgnore @Lob @Column(columnDefinition="LONGBLOB") public byte[] carMediaData;
 @JsonIgnore public String carMediaType;
 @JsonProperty(access = JsonProperty.Access.READ_ONLY)
 public boolean getHasCarMedia() {
  return (carMediaType != null && !carMediaType.isBlank()) || (carMediaData != null && carMediaData.length > 0);
 }
 @Column(columnDefinition="LONGTEXT") public String bio;
 public Driver(){}
}
