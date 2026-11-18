import json
import os
import threading
import time
from typing import Any, Optional

try:
    import redis  # type: ignore
except ImportError:  # pragma: no cover
    redis = None


class _InMemoryTTLCache:
    """Thread-safe in-memory TTL cache used automatically when Redis is unavailable."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._store: dict[str, tuple[float, str]] = {}

    def get(self, key: str) -> Optional[str]:
        now = time.monotonic()
        with self._lock:
            entry = self._store.get(key)
            if not entry:
                return None
            expires_at, raw = entry
            if expires_at <= now:
                self._store.pop(key, None)
                return None
            return raw

    def set(self, key: str, value: str, ttl_seconds: int) -> None:
        expires_at = time.monotonic() + max(1, ttl_seconds)
        with self._lock:
            self._store[key] = (expires_at, value)

    def delete(self, key: str) -> None:
        with self._lock:
            self._store.pop(key, None)

    def delete_prefix(self, prefix: str) -> int:
        with self._lock:
            keys = [k for k in self._store if k.startswith(prefix)]
            for k in keys:
                self._store.pop(k, None)
            return len(keys)

    def clear(self) -> None:
        with self._lock:
            self._store.clear()


class CacheService:
    """
    Production Redis cache with automatic graceful fallback to an in-memory TTL store.
    Reads `REDIS_URL` from the environment; never crashes local dev or tests if Redis is absent.
    """

    def __init__(self, redis_url: Optional[str] = None) -> None:
        self._redis_url = (redis_url if redis_url is not None else os.getenv("REDIS_URL", "")).strip()
        self._memory = _InMemoryTTLCache()
        self._redis_client: Any = None
        self._using_redis = False
        self._init_redis()

    def _init_redis(self) -> None:
        if not self._redis_url or redis is None:
            self._redis_client = None
            self._using_redis = False
            return
        try:
            client = redis.Redis.from_url(
                self._redis_url,
                decode_responses=True,
                socket_connect_timeout=1.5,
                socket_timeout=1.5,
            )
            client.ping()
            self._redis_client = client
            self._using_redis = True
        except Exception:
            self._redis_client = None
            self._using_redis = False

    def backend_status(self) -> str:
        return "redis" if self._using_redis else "memory-fallback"

    def get_json(self, key: str) -> Optional[Any]:
        raw: Optional[str] = None
        if self._using_redis and self._redis_client is not None:
            try:
                raw = self._redis_client.get(key)
            except Exception:
                self._using_redis = False
                raw = self._memory.get(key)
        else:
            raw = self._memory.get(key)

        if raw is None:
            return None
        try:
            return json.loads(raw)
        except Exception:
            return None

    def set_json(self, key: str, value: Any, ttl_seconds: int = 300) -> None:
        payload = json.dumps(value, default=str)
        if self._using_redis and self._redis_client is not None:
            try:
                self._redis_client.setex(key, max(1, ttl_seconds), payload)
                return
            except Exception:
                self._using_redis = False
        self._memory.set(key, payload, ttl_seconds)

    def delete(self, key: str) -> None:
        if self._using_redis and self._redis_client is not None:
            try:
                self._redis_client.delete(key)
            except Exception:
                self._using_redis = False
        self._memory.delete(key)

    def delete_prefix(self, prefix: str) -> int:
        removed = self._memory.delete_prefix(prefix)
        if self._using_redis and self._redis_client is not None:
            try:
                keys = list(self._redis_client.scan_iter(match=f"{prefix}*"))
                if keys:
                    removed += int(self._redis_client.delete(*keys))
            except Exception:
                self._using_redis = False
        return removed

    def clear(self) -> None:
        self._memory.clear()


cache = CacheService()
