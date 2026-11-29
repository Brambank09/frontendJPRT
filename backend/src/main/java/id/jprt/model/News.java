package id.jprt.model;
import jakarta.persistence.*;
@Entity @Table(name="newss") public class News extends BaseEntity {
 public String title;
 public String category;
 public String imageUrl;
 public String date;
 public String excerpt;
 @Column(columnDefinition="LONGTEXT") public String body;
 public News(){}
}
