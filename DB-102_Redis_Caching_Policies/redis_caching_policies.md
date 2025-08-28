# Redis Caching Policies

## Cache Expiration
- Set TTL for inventory items to 600 seconds.
- Use LRU eviction policy to manage memory.

## Cache Monitoring
- Monitor cache hit ratio via Redis INFO.
- Alert if hit ratio falls below 80%.

## Session Management
- Store sessions in Redis hashes.
- Secure sessions with encryption and ACLs.
