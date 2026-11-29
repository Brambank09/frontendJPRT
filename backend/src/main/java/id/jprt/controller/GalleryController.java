package id.jprt.controller;
import id.jprt.model.Gallery; import id.jprt.repository.GalleryRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/gallery") public class GalleryController { private final GalleryRepository repo; public GalleryController(GalleryRepository repo){this.repo=repo;}
 @GetMapping public List<Gallery> all(){return repo.findAll();}
 @GetMapping("/{id}") public ResponseEntity<Gallery> one(@PathVariable long id){return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
 @PostMapping public ResponseEntity<Gallery> create(@RequestBody Gallery item){item.id=null; return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(item));}
 @PutMapping("/{id}") public ResponseEntity<Gallery> update(@PathVariable long id,@RequestBody Gallery item){if(!repo.existsById(id))return ResponseEntity.notFound().build(); {
   Gallery existing=repo.findById(id).orElse(null);
   if(existing==null)return ResponseEntity.notFound().build();
   item.id=id;
   if(item.mediaData==null)item.mediaData=existing.mediaData;
   if(item.mediaType==null)item.mediaType=existing.mediaType;
   return ResponseEntity.ok(repo.save(item));
 }}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable long id){if(!repo.existsById(id))return ResponseEntity.notFound().build(); repo.deleteById(id); return ResponseEntity.noContent().build();}
}
