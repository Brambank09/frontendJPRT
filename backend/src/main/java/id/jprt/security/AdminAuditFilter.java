package id.jprt.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class AdminAuditFilter extends OncePerRequestFilter {
    private static final Logger log = LoggerFactory.getLogger("JPRT_ADMIN_AUDIT");
    @Override protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain) throws ServletException, IOException {
        boolean mutation = req.getRequestURI().startsWith("/api/") && !req.getMethod().equals("GET") && !req.getMethod().equals("HEAD") && !req.getMethod().equals("OPTIONS");
        try { chain.doFilter(req, res); }
        finally {
            if (mutation) {
                Authentication a = SecurityContextHolder.getContext().getAuthentication();
                String user = a == null ? "anonymous" : a.getName().replaceAll("[^a-zA-Z0-9_.@-]", "_");
                log.info("event=ADMIN_API method={} path={} status={} username={} ip={}", req.getMethod(), req.getRequestURI(), res.getStatus(), user, req.getRemoteAddr());
            }
        }
    }
}
