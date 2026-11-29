package id.jprt.controller;
import id.jprt.model.Result; import id.jprt.repository.ResultRepository; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/results") public class ResultController { private final ResultRepository repo; public ResultController(ResultRepository repo){this.repo=repo;}
 @GetMapping public List<Result> all(){return repo.findAll();}
 @GetMapping("/{id}") public ResponseEntity<Result> one(@PathVariable long id){return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
 @PostMapping public ResponseEntity<Result> create(@RequestBody Result item){item.id=null; return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(item));}
 @PutMapping("/{id}") public ResponseEntity<Result> update(@PathVariable long id,@RequestBody Result item){if(!repo.existsById(id))return ResponseEntity.notFound().build(); item.id=id; return ResponseEntity.ok(repo.save(item));}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable long id){if(!repo.existsById(id))return ResponseEntity.notFound().build(); repo.deleteById(id); return ResponseEntity.noContent().build();}
}
