package id.jprt.controller;

import id.jprt.model.Driver;
import id.jprt.model.Gallery;
import id.jprt.model.News;
import id.jprt.repository.DriverRepository;
import id.jprt.repository.GalleryRepository;
import id.jprt.repository.NewsRepository;
// import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/media")
public class MediaController {
    private static final long MAX_FILE_SIZE = 50L * 1024 * 1024;

    private final NewsRepository newsRepository;
    private final GalleryRepository galleryRepository;
    private final DriverRepository driverRepository;

    public MediaController(NewsRepository newsRepository, GalleryRepository galleryRepository,
                           DriverRepository driverRepository) {
        this.newsRepository = newsRepository;
        this.galleryRepository = galleryRepository;
        this.driverRepository = driverRepository;
    }

    @PostMapping("/{type}/{id}")
    public ResponseEntity<?> upload(@PathVariable String type, @PathVariable long id,
                                    @RequestParam("file") MultipartFile file) throws IOException {
        if (file.isEmpty()) return ResponseEntity.badRequest().body("File kosong");
        if (file.getSize() > MAX_FILE_SIZE) return ResponseEntity.badRequest().body("Maksimal ukuran file 50MB");

        byte[] bytes = file.getBytes();
        String detectedMime = detectMime(bytes);
        if (detectedMime == null) return ResponseEntity.badRequest().body("Isi file tidak dikenali atau format tidak didukung.");
        String extension = extension(file.getOriginalFilename());
        if (!extensionMatches(extension, detectedMime)) return ResponseEntity.badRequest().body("Ekstensi file tidak sesuai dengan isi file.");
        String suppliedMime = file.getContentType();
        if (suppliedMime != null && !suppliedMime.isBlank() && !suppliedMime.equalsIgnoreCase("application/octet-stream") && !suppliedMime.equalsIgnoreCase(detectedMime)) {
            return ResponseEntity.badRequest().body("MIME type tidak sesuai dengan signature file.");
        }
        boolean isImage = detectedMime.startsWith("image/");
        boolean isVideo = detectedMime.startsWith("video/");
        if (!isImage && !(type.equals("gallery") && isVideo)) {
            return ResponseEntity.badRequest().body("Format tidak didukung. News/Drivers hanya gambar; Gallery menerima gambar atau video.");
        }
        String mime = detectedMime;

        switch (type) {
            case "news" -> {
                News item = newsRepository.findById(id).orElse(null);
                if (item == null) return ResponseEntity.notFound().build();
                item.mediaData = bytes;
                item.mediaType = mime;
                newsRepository.save(item);
            }
            case "gallery" -> {
                Gallery item = galleryRepository.findById(id).orElse(null);
                if (item == null) return ResponseEntity.notFound().build();
                item.mediaData = bytes;
                item.mediaType = mime;
                item.mediaKind = isVideo ? "VIDEO" : "IMAGE";
                item.imageUrl = null;
                galleryRepository.save(item);
            }
            case "drivers" -> {
                Driver item = driverRepository.findById(id).orElse(null);
                if (item == null) return ResponseEntity.notFound().build();
                item.mediaData = bytes;
                item.mediaType = mime;
                driverRepository.save(item);
            }
            default -> { return ResponseEntity.badRequest().body("Tipe media tidak didukung"); }
        }
        return ResponseEntity.ok(Map.of("message", "Media tersimpan di database", "url", "/api/media/" + type + "/" + id));
    }

    private static String extension(String filename) {
        if (filename == null || !filename.contains(".")) return "";
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase(java.util.Locale.ROOT);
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
        if (b.length >= 3 && (b[0]&255)==0xFF && (b[1]&255)==0xD8 && (b[2]&255)==0xFF) return "image/jpeg";
        if (b.length >= 8 && (b[0]&255)==0x89 && b[1]=='P' && b[2]=='N' && b[3]=='G' && b[4]==13 && b[5]==10 && b[6]==26 && b[7]==10) return "image/png";
        if (b.length >= 6 && b[0]=='G' && b[1]=='I' && b[2]=='F' && b[3]=='8') return "image/gif";
        if (b.length >= 12 && b[0]=='R' && b[1]=='I' && b[2]=='F' && b[3]=='F' && b[8]=='W' && b[9]=='E' && b[10]=='B' && b[11]=='P') return "image/webp";
        if (b.length >= 12 && b[4]=='f' && b[5]=='t' && b[6]=='y' && b[7]=='p') return "video/mp4";
        if (b.length >= 4 && (b[0]&255)==0x1A && (b[1]&255)==0x45 && (b[2]&255)==0xDF && (b[3]&255)==0xA3) return "video/webm";
        return null;
    }

    @GetMapping("/{type}/{id}")
    public ResponseEntity<byte[]> get(@PathVariable String type, @PathVariable long id) {
        byte[] data = null;
        String mime = "application/octet-stream";
        switch (type) {
            case "news" -> {
                News item = newsRepository.findById(id).orElse(null);
                // if (item != null) { data = item.mediaData; mime = item.mediaType; }
                if (item != null) {
                    data = item.mediaData;
                    mime = (item.mediaType != null && !item.mediaType.isBlank())
                            ? item.mediaType
                            : "application/octet-stream";
                }
            }
            case "gallery" -> {
                Gallery item = galleryRepository.findById(id).orElse(null);
                // if (item != null) { data = item.mediaData; mime = item.mediaType; }
                if (item != null) {
                    data = item.mediaData;
                    mime = (item.mediaType != null && !item.mediaType.isBlank())
                            ? item.mediaType
                            : "application/octet-stream";
                }
            }
            case "drivers" -> {
                Driver item = driverRepository.findById(id).orElse(null);
                // if (item != null) { data = item.mediaData; mime = item.mediaType; }
                if (item != null) {
                    data = item.mediaData;
                    mime = (item.mediaType != null && !item.mediaType.isBlank())
                            ? item.mediaType
                            : "application/octet-stream";
                }
            }
            default -> { return ResponseEntity.notFound().build(); }
        }
        // if (data == null || data.length == 0) return ResponseEntity.notFound().build();
        // // MediaType contentType;
        // // try { contentType = MediaType.parseMediaType(mime == null ? "application/octet-stream" : mime); }
        // // catch (Exception ignored) { contentType = MediaType.APPLICATION_OCTET_STREAM; }
        // // return ResponseEntity.ok().contentType(contentType).header("X-Content-Type-Options", "nosniff").body(data);
        // MediaType contentType = MediaType.APPLICATION_OCTET_STREAM;
        // try {
        //     contentType = MediaType.parseMediaType(mime);
        // } catch (IllegalArgumentException ignored) {
        //     // Gunakan application/octet-stream jika MIME tidak valid
        // }
        // return ResponseEntity.ok().contentType(contentType).header("X-Content-Type-Options", "nosniff").body(data);

        String safeMime = (mime != null && !mime.isBlank())
                ? mime
                : "application/octet-stream";

        MediaType contentType = MediaType.APPLICATION_OCTET_STREAM;

        try {
            MediaType parsed = MediaType.parseMediaType(safeMime);

            if (parsed != null) {
                contentType = parsed;
            }
        } catch (IllegalArgumentException ignored) {
            // Gunakan application/octet-stream jika MIME tidak valid
        }

        return ResponseEntity.ok()
                .contentType(contentType)
                .header("X-Content-Type-Options", "nosniff")
                .body(data);

    }
}
