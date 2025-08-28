# Backup and Recovery Procedures

## PostgreSQL
- Use pg_dump for logical backups daily.
- Use continuous WAL archiving for point-in-time recovery.

## Redis
- Enable RDB snapshots every 15 minutes.
- Use AOF for durability with fsync every second.

## Neo4j
- Use neo4j-admin backup tool for full backups.
- Schedule backups during low traffic periods.

## Recovery
- Test restore procedures quarterly.
- Document RTO and RPO targets and ensure backups meet them.
