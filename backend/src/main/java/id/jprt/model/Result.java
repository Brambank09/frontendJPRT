package id.jprt.model;
import jakarta.persistence.*;
@Entity @Table(name="results") public class Result extends BaseEntity {
 public String date;
 public String event;
 public String track;
 public String drivers;
 public String car;
 public String position;
 public Integer laps;
 public Result(){}
}
