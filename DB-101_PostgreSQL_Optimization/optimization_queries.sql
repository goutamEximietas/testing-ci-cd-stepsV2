-- PostgreSQL Optimization Queries

-- Analyze tables for query planner
ANALYZE orders;
ANALYZE inventory;
ANALYZE stock_adjustments;
ANALYZE warehouse_tasks;

-- Vacuum tables to reclaim storage
VACUUM FULL orders;
VACUUM FULL inventory;
VACUUM FULL stock_adjustments;
VACUUM FULL warehouse_tasks;

-- Example optimized query with index usage
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 123 AND status = 'pending';
