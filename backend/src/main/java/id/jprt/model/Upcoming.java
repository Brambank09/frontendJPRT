package id.jprt.model;
import jakarta.persistence.*;
@Entity @Table(name="upcomings") public class Upcoming extends BaseEntity {
 public String date;
 public String event;
 public String track;
 public String series;
 public String drivers;
 public Upcoming(){}
}
