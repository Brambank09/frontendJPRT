package id.jprt.repository;
import id.jprt.model.News; import org.springframework.data.jpa.repository.JpaRepository;
public interface NewsRepository extends JpaRepository<News,Long> {}
