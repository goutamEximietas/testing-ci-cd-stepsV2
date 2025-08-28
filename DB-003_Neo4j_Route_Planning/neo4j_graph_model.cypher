// Neo4j Graph Data Model for Warehouse Route Planning

// Create constraints
CREATE CONSTRAINT ON (w:Warehouse) ASSERT w.id IS UNIQUE;
CREATE CONSTRAINT ON (r:Route) ASSERT r.id IS UNIQUE;
CREATE CONSTRAINT ON (p:Path) ASSERT p.id IS UNIQUE;

// Create sample nodes
CREATE (w1:Warehouse {id: 'W1', name: 'Main Warehouse', location: '123 Warehouse St'});
CREATE (w2:Warehouse {id: 'W2', name: 'Secondary Warehouse', location: '456 Warehouse Ave'});

// Create relationships representing routes
CREATE (w1)-[:CONNECTED_TO {distance: 10, time: 15}]->(w2);
CREATE (w2)-[:CONNECTED_TO {distance: 10, time: 15}]->(w1);

// Sample path
CREATE (p1:Path {id: 'P1', description: 'Route from W1 to W2'});
CREATE (w1)-[:STARTS_PATH]->(p1);
CREATE (p1)-[:ENDS_AT]->(w2);

// Indexes for performance
CREATE INDEX ON :Warehouse(location);
CREATE INDEX ON :Route(id);
