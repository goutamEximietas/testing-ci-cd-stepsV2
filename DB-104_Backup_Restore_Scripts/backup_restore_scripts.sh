#!/bin/bash

# Backup PostgreSQL
pg_dump -U postgres -F c task_management_db > /backups/task_management_db_$(date +%F).dump

# Backup Redis
redis-cli SAVE
cp /var/lib/redis/dump.rdb /backups/redis_dump_$(date +%F).rdb

# Backup Neo4j
neo4j-admin backup --backup-dir=/backups/neo4j --name=neo4j_backup_$(date +%F)

# Restore PostgreSQL
# pg_restore -U postgres -d task_management_db /backups/task_management_db_YYYY-MM-DD.dump

# Restore Redis
# cp /backups/redis_dump_YYYY-MM-DD.rdb /var/lib/redis/dump.rdb
# redis-cli SHUTDOWN
# systemctl start redis

# Restore Neo4j
# neo4j-admin restore --from=/backups/neo4j/neo4j_backup_YYYY-MM-DD --database=neo4j --force

# Note: Replace YYYY-MM-DD with actual date
