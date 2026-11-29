package id.jprt.model;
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
 @Column(columnDefinition="LONGTEXT") public String bio;
 public Driver(){}
}
