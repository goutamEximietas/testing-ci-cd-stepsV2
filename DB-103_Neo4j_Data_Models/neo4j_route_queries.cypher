// Neo4j Queries for Warehouse Route Planning

// Find shortest path between two warehouses
MATCH (start:Warehouse {id: 'W1'}), (end:Warehouse {id: 'W2'})
CALL algo.shortestPath.stream(start, end, 'distance')
YIELD nodeId, cost
RETURN algo.getNodeById(nodeId).name AS warehouse, cost

// Find all connected warehouses
MATCH (w:Warehouse)-[:CONNECTED_TO]->(connected)
RETURN w.name, connected.name
