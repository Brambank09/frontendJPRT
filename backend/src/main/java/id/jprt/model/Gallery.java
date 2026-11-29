package id.jprt.model;
import jakarta.persistence.*;
@Entity @Table(name="gallerys") public class Gallery extends BaseEntity {
 public String imageUrl;
 public String mediaKind = "IMAGE";
 public String caption;
 public String event;
 public Gallery(){}
}
