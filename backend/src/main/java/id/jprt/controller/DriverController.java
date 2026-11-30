package id.jprt.controller;
import id.jprt.model.Driver; import id.jprt.repository.DriverRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/drivers") public class DriverController { private final DriverRepository repo; public DriverController(DriverRepository repo){this.repo=repo;}
 @GetMapping public List<Driver> all(){return repo.findAll();}
 @GetMapping("/{id}") public ResponseEntity<Driver> one(@PathVariable long id){return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
 @PostMapping public ResponseEntity<Driver> create(@RequestBody Driver item){item.id=null; return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(item));}
 @PutMapping("/{id}") public ResponseEntity<Driver> update(@PathVariable long id,@RequestBody Driver item){if(!repo.existsById(id))return ResponseEntity.notFound().build(); {
   Driver existing=repo.findById(id).orElse(null);
   if(existing==null)return ResponseEntity.notFound().build();
   item.id=id;
   if(item.mediaData==null)item.mediaData=existing.mediaData;
   if(item.mediaType==null)item.mediaType=existing.mediaType;
   if(item.carMediaData==null)item.carMediaData=existing.carMediaData;
   if(item.carMediaType==null)item.carMediaType=existing.carMediaType;
   return ResponseEntity.ok(repo.save(item));
 }}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable long id){if(!repo.existsById(id))return ResponseEntity.notFound().build(); repo.deleteById(id); return ResponseEntity.noContent().build();}
}
