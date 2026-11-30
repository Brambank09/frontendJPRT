package id.jprt.model;

import jakarta.persistence.*;

@Entity
@Table(name = "recruitments")
public class Recruitment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    public String fullName;

    @Column(columnDefinition = "LONGTEXT")
    public String racingExperience;

    public String discordUsername;
    public String email;
    public String status = "PENDING";

    @Column(columnDefinition = "TEXT")
    public String adminNotes = "";

    public String submittedAt;

    public Recruitment() {}
}
