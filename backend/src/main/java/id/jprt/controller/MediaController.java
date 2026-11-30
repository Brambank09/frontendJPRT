package id.jprt.controller;

import id.jprt.model.Driver;
import id.jprt.model.Gallery;
import id.jprt.model.News;
import id.jprt.repository.DriverRepository;
import id.jprt.repository.GalleryRepository;
import id.jprt.repository.NewsRepository;
import java.io.IOException;
import java.util.Locale;
import java.util.Map;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/media")
public class MediaController {
    private static final long MAX_FILE_SIZE = 50L * 1024 * 1024;

    private final NewsRepository newsRepository;
    private final GalleryRepository galleryRepository;
    private final DriverRepository driverRepository;

    public MediaController(
            NewsRepository newsRepository,
            GalleryRepository galleryRepository,
            DriverRepository driverRepository) {
        this.newsRepository = newsRepository;
        this.galleryRepository = galleryRepository;
        this.driverRepository = driverRepository;
    }

    @PostMapping("/{type}/{id}")
    public ResponseEntity<?> upload(
            @PathVariable String type,
            @PathVariable long id,
            @RequestParam("file") MultipartFile file) throws IOException {
        if (file.isEmpty()) return ResponseEntity.badRequest().body("File kosong");
        if (file.getSize() > MAX_FILE_SIZE) return ResponseEntity.badRequest().body("Maksimal ukuran file 50MB");

        byte[] bytes = file.getBytes();
        String detectedMime = detectMime(bytes);
        if (detectedMime == null) return ResponseEntity.badRequest().body("Isi file tidak dikenali atau format tidak didukung.");

        String extension = extension(file.getOriginalFilename());
        if (!extensionMatches(extension, detectedMime)) {
            return ResponseEntity.badRequest().body("Ekstensi file tidak sesuai dengan isi file.");
        }

        String suppliedMime = file.getContentType();
        if (suppliedMime != null
                && !suppliedMime.isBlank()
                && !suppliedMime.equalsIgnoreCase("application/octet-stream")
                && !suppliedMime.equalsIgnoreCase(detectedMime)) {
            return ResponseEntity.badRequest().body("MIME type tidak sesuai dengan signature file.");
        }

        boolean isImage = detectedMime.startsWith("image/");
        boolean isVideo = detectedMime.startsWith("video/");
        if (!isImage && !(type.equals("gallery") && isVideo)) {
            return ResponseEntity.badRequest().body("Format tidak didukung. News/Drivers hanya gambar; Gallery menerima gambar atau video.");
        }

        switch (type) {
            case "news" -> {
                News item = newsRepository.findById(id).orElse(null);
                if (item == null) return ResponseEntity.notFound().build();
                item.mediaData = bytes;
                item.mediaType = detectedMime;
                item.imageUrl = null;
                newsRepository.save(item);
            }
            case "gallery" -> {
                Gallery item = galleryRepository.findById(id).orElse(null);
                if (item == null) return ResponseEntity.notFound().build();
                item.mediaData = bytes;
                item.mediaType = detectedMime;
                item.mediaKind = isVideo ? "VIDEO" : "IMAGE";
                item.imageUrl = null;
                galleryRepository.save(item);
            }
            case "drivers" -> {
                Driver item = driverRepository.findById(id).orElse(null);
                if (item == null) return ResponseEntity.notFound().build();
                item.mediaData = bytes;
                item.mediaType = detectedMime;
                item.imageUrl = null;
                driverRepository.save(item);
            }
            case "driver-car" -> {
                Driver item = driverRepository.findById(id).orElse(null);
                if (item == null) return ResponseEntity.notFound().build();
                item.carMediaData = bytes;
                item.carMediaType = detectedMime;
                item.carImageUrl = null;
                driverRepository.save(item);
            }
            default -> {
                return ResponseEntity.badRequest().body("Tipe media tidak didukung");
            }
        }
        return ResponseEntity.ok(Map.of("message", "Media tersimpan di database", "url", "/api/media/" + type + "/" + id));
    }

    @DeleteMapping("/driver-car/{id}")
    public ResponseEntity<Void> deleteDriverCar(@PathVariable long id) {
        Driver item = driverRepository.findById(id).orElse(null);
        if (item == null) return ResponseEntity.notFound().build();
        item.carMediaData = null;
        item.carMediaType = null;
        item.carImageUrl = null;
        driverRepository.save(item);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{type}/{id}")
    public ResponseEntity<byte[]> get(@PathVariable String type, @PathVariable long id) {
        MediaPayload payload = findMedia(type, id);
        if (payload == null || payload.data() == null || payload.data().length == 0) {
            return ResponseEntity.notFound().build();
        }

        String safeMime = (payload.mime() != null && !payload.mime().isBlank())
                ? payload.mime()
                : "application/octet-stream";

        MediaType contentType = MediaType.APPLICATION_OCTET_STREAM;
        try {
            contentType = MediaType.parseMediaType(safeMime);
        } catch (IllegalArgumentException ignored) {
            // Fall back to octet-stream if stored MIME value is malformed.
        }

        return ResponseEntity.ok()
                .contentType(contentType)
                .header("X-Content-Type-Options", "nosniff")
                .body(payload.data());
    }

    private MediaPayload findMedia(String type, long id) {
        return switch (type) {
            case "news" -> newsRepository.findById(id).map(item -> new MediaPayload(item.mediaData, item.mediaType)).orElse(null);
            case "gallery" -> galleryRepository.findById(id).map(item -> new MediaPayload(item.mediaData, item.mediaType)).orElse(null);
            case "drivers" -> driverRepository.findById(id).map(item -> new MediaPayload(item.mediaData, item.mediaType)).orElse(null);
            case "driver-car" -> driverRepository.findById(id).map(item -> new MediaPayload(item.carMediaData, item.carMediaType)).orElse(null);
            default -> null;
        };
    }

    private record MediaPayload(byte[] data, String mime) {}

    private static String extension(String filename) {
        if (filename == null || !filename.contains(".")) return "";
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
    }

    private static boolean extensionMatches(String ext, String mime) {
        return switch (mime) {
            case "image/jpeg" -> ext.equals("jpg") || ext.equals("jpeg");
            case "image/png" -> ext.equals("png");
            case "image/gif" -> ext.equals("gif");
            case "image/webp" -> ext.equals("webp");
            case "video/mp4" -> ext.equals("mp4");
            case "video/webm" -> ext.equals("webm");
            default -> false;
        };
    }

    private static String detectMime(byte[] b) {
        if (b.length >= 3 && (b[0] & 255) == 0xFF && (b[1] & 255) == 0xD8 && (b[2] & 255) == 0xFF) return "image/jpeg";
        if (b.length >= 8 && (b[0] & 255) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G' && b[4] == 13 && b[5] == 10 && b[6] == 26 && b[7] == 10) return "image/png";
        if (b.length >= 6 && b[0] == 'G' && b[1] == 'I' && b[2] == 'F' && b[3] == '8') return "image/gif";
        if (b.length >= 12 && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F' && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') return "image/webp";
        if (b.length >= 12 && b[4] == 'f' && b[5] == 't' && b[6] == 'y' && b[7] == 'p') return "video/mp4";
        if (b.length >= 4 && (b[0] & 255) == 0x1A && (b[1] & 255) == 0x45 && (b[2] & 255) == 0xDF && (b[3] & 255) == 0xA3) return "video/webm";
        return null;
    }
}
