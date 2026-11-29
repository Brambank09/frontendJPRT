package id.jprt.controller;

import id.jprt.security.LoginAttemptService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Logger log = LoggerFactory.getLogger("JPRT_ADMIN_AUDIT");
    private final AuthenticationManager authManager;
    private final LoginAttemptService attempts;
    private final CookieCsrfTokenRepository csrfRepository;
    private final SecurityContextRepository contextRepo = new HttpSessionSecurityContextRepository();
    public AuthController(AuthenticationManager authManager, LoginAttemptService attempts, CookieCsrfTokenRepository csrfRepository) { this.authManager = authManager; this.attempts = attempts; this.csrfRepository = csrfRepository; }

    @GetMapping("/csrf") public ResponseEntity<Map<String,String>> csrf(CsrfToken token) { return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("token", token.getToken())); }
    @GetMapping("/status") public ResponseEntity<Map<String,Boolean>> status(Authentication auth) { return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("authenticated", auth != null && auth.isAuthenticated() && !(auth instanceof AnonymousAuthenticationToken))); }

    @PostMapping("/login") public ResponseEntity<?> login(@RequestBody LoginRequest body, HttpServletRequest request, HttpServletResponse response) {
        String ip = request.getRemoteAddr();
        if (attempts.isBlocked(ip)) return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body(Map.of("message", "Terlalu banyak percobaan login. Coba lagi 15 menit."));
        final Authentication authentication;
        try {
            authentication = authManager.authenticate(new UsernamePasswordAuthenticationToken(body.username(), body.password()));
        } catch (Exception ex) {
            attempts.failed(ip);
            log.warn("event=LOGIN_FAILURE username={} ip={}", safe(body.username()), ip);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Username atau password salah."));
        }
        attempts.succeeded(ip);
        HttpSession existingSession = request.getSession(false);
        if (existingSession != null) request.changeSessionId();
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);
        contextRepo.saveContext(context, request, response);
        csrfRepository.saveToken(null, request, response);
        log.info("event=LOGIN_SUCCESS username={} ip={}", safe(body.username()), ip);
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Map.of("authenticated", true));
    }

    @PostMapping("/logout") public ResponseEntity<?> logout(HttpServletRequest request, HttpServletResponse response) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        log.info("event=LOGOUT username={}", auth == null ? "unknown" : safe(auth.getName()));
        SecurityContextHolder.clearContext();
        if (request.getSession(false) != null) request.getSession(false).invalidate();
        csrfRepository.saveToken(null, request, response);
        return ResponseEntity.ok(Map.of("authenticated", false));
    }
    private static String safe(String s) { return s == null ? "unknown" : s.replaceAll("[^a-zA-Z0-9_.@-]", "_"); }
    public record LoginRequest(String username, String password) {}
}
