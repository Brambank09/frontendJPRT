package id.jprt.controller;
import id.jprt.model.News; import id.jprt.repository.NewsRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/news") public class NewsController { private final NewsRepository repo; public NewsController(NewsRepository repo){this.repo=repo;}
 @GetMapping public List<News> all(){return repo.findAll();}
 @GetMapping("/{id}") public ResponseEntity<News> one(@PathVariable long id){return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
 @PostMapping public ResponseEntity<News> create(@RequestBody News item){item.id=null; return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(item));}
 @PutMapping("/{id}") public ResponseEntity<News> update(@PathVariable long id,@RequestBody News item){if(!repo.existsById(id))return ResponseEntity.notFound().build(); {
   News existing=repo.findById(id).orElse(null);
   if(existing==null)return ResponseEntity.notFound().build();
   item.id=id;
   if(item.mediaData==null)item.mediaData=existing.mediaData;
   if(item.mediaType==null)item.mediaType=existing.mediaType;
   return ResponseEntity.ok(repo.save(item));
 }}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable long id){if(!repo.existsById(id))return ResponseEntity.notFound().build(); repo.deleteById(id); return ResponseEntity.noContent().build();}
}
