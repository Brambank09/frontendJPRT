package id.jprt.controller;
import id.jprt.model.Upcoming; import id.jprt.repository.UpcomingRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/upcoming") public class UpcomingController { private final UpcomingRepository repo; public UpcomingController(UpcomingRepository repo){this.repo=repo;}
 @GetMapping public List<Upcoming> all(){return repo.findAll();}
 @GetMapping("/{id}") public ResponseEntity<Upcoming> one(@PathVariable long id){return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
 @PostMapping public ResponseEntity<Upcoming> create(@RequestBody Upcoming item){item.id=null; return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(item));}
 @PutMapping("/{id}") public ResponseEntity<Upcoming> update(@PathVariable long id,@RequestBody Upcoming item){if(!repo.existsById(id))return ResponseEntity.notFound().build(); item.id=id; return ResponseEntity.ok(repo.save(item));}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable long id){if(!repo.existsById(id))return ResponseEntity.notFound().build(); repo.deleteById(id); return ResponseEntity.noContent().build();}
}
