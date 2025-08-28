# Indexing, Partitioning, and Archival Strategies

## Indexing
- Use B-tree indexes on frequently queried columns such as order_id, customer_id, and status.
- Implement partial indexes for active orders to improve query performance.

## Partitioning
- Partition orders and stock_adjustments tables by date (monthly) to manage large datasets efficiently.
- Use declarative partitioning in PostgreSQL for ease of maintenance.

## Archival
- Archive data older than 2 years to a separate archival database.
- Use automated scripts to move data during off-peak hours.
- Ensure archived data is still queryable for reporting purposes.

## Maintenance
- Regularly monitor index usage and reindex as necessary.
- Review partition sizes and adjust partitioning strategy as data grows.
