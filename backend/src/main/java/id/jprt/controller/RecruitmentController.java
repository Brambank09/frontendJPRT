package id.jprt.controller;

import id.jprt.model.Recruitment;
import id.jprt.repository.RecruitmentRepository;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recruitments")
public class RecruitmentController {
    private static final Set<String> ALLOWED_STATUSES = Set.of("PENDING", "IN_REVIEW", "ACCEPTED", "REJECTED");
    private static final DateTimeFormatter TS_FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    private final RecruitmentRepository repo;

    public RecruitmentController(RecruitmentRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Recruitment> all() {
        return repo.findAllByOrderByIdDesc();
    }

    @PostMapping
    public ResponseEntity<?> submit(@RequestBody Recruitment body) {
        String fullName = clean(body.fullName);
        String experience = clean(body.racingExperience);
        String discord = clean(body.discordUsername);
        String email = clean(body.email);

        if (fullName.isEmpty() || experience.isEmpty() || discord.isEmpty() || !isValidEmail(email)
                || fullName.length() > 255 || discord.length() > 255 || email.length() > 255 || experience.length() > 10000) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Please fill in all required fields with a valid email address."));
        }

        Recruitment entry = new Recruitment();
        entry.fullName = fullName;
        entry.racingExperience = experience;
        entry.discordUsername = discord;
        entry.email = email;
        entry.status = "PENDING";
        entry.adminNotes = "";
        entry.submittedAt = LocalDateTime.now(ZoneId.of("Asia/Jakarta")).format(TS_FMT);

        repo.save(entry);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Application received."));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable long id, @RequestBody Recruitment body) {
        Recruitment existing = repo.findById(id).orElse(null);
        if (existing == null) return ResponseEntity.notFound().build();

        if (body.status != null && !body.status.isBlank()) {
            String nextStatus = body.status.trim().toUpperCase(Locale.ROOT);
            if (!ALLOWED_STATUSES.contains(nextStatus)) {
                return ResponseEntity.badRequest().body(Map.of("message", "Invalid status value."));
            }
            existing.status = nextStatus;
        }
        if (body.adminNotes != null) {
            existing.adminNotes = body.adminNotes.trim();
        }
        return ResponseEntity.ok(repo.save(existing));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private static String clean(String value) {
        return value == null ? "" : value.trim();
    }

    private static boolean isValidEmail(String email) {
        if (email.isEmpty() || email.contains(" ")) return false;
        int at = email.indexOf('@');
        int dot = email.lastIndexOf('.');
        return at > 0 && dot > at + 1 && dot < email.length() - 1;
    }
}
