package id.jprt.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "site_settings")
public class SiteSettings {
    @Id
    public Long id = 1L;

    public String liveSeason = "LIVE SEASON 2026";
    public String raceWins = "70+";
    public String podiums = "143";
    public String driversCount = "6";
    public String championships = "12";

    // Homepage content selections (stored as comma-separated entity IDs)
    public String homeNewsIds = "";
    public String homeGalleryIds = "";
    public String homeDriverIds = "";
    public boolean homeNewsConfigured = false;
    public boolean homeGalleryConfigured = false;
    public boolean homeDriversConfigured = false;

    public SiteSettings() {}
}
