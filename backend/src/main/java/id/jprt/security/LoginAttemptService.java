package id.jprt.security;

import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Service;

@Service
public class LoginAttemptService {
    private static final int MAX_ATTEMPTS = 5;
    private static final long LOCK_MILLIS = 15 * 60 * 1000L;
    private final ConcurrentHashMap<String, Attempt> attempts = new ConcurrentHashMap<>();
    private record Attempt(int failures, long lockedUntil) {}
    public boolean isBlocked(String key) {
        Attempt a = attempts.get(key);
        if (a == null) return false;
        if (a.lockedUntil() > 0 && a.lockedUntil() <= Instant.now().toEpochMilli()) { attempts.remove(key); return false; }
        return a.lockedUntil() > Instant.now().toEpochMilli();
    }
    public void failed(String key) {
        attempts.compute(key, (k, old) -> {
            int count = old == null ? 1 : old.failures() + 1;
            return new Attempt(count, count >= MAX_ATTEMPTS ? Instant.now().toEpochMilli() + LOCK_MILLIS : 0);
        });
    }
    public void succeeded(String key) { attempts.remove(key); }
}
