package id.jprt.controller;

import id.jprt.model.SiteSettings;
import id.jprt.repository.SiteSettingsRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
public class SiteSettingsController {
    private final SiteSettingsRepository repo;

    public SiteSettingsController(SiteSettingsRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public SiteSettings get() {
        return repo.findById(1L).orElseGet(() -> repo.save(new SiteSettings()));
    }

    @PutMapping
    public ResponseEntity<SiteSettings> update(@RequestBody SiteSettings body) {
        SiteSettings existing = repo.findById(1L).orElseGet(SiteSettings::new);
        existing.id = 1L;
        if (body.liveSeason != null) existing.liveSeason = body.liveSeason.trim();
        if (body.raceWins != null) existing.raceWins = body.raceWins.trim();
        if (body.podiums != null) existing.podiums = body.podiums.trim();
        if (body.driversCount != null) existing.driversCount = body.driversCount.trim();
        if (body.championships != null) existing.championships = body.championships.trim();
        return ResponseEntity.ok(repo.save(existing));
    }
}
