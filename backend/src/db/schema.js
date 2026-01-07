import { pgTable, serial, varchar, integer, decimal, boolean, timestamp, text, jsonb } from 'drizzle-orm/pg-core';

// Heap Areas - Main terminal zones
export const heapAreas = pgTable('heap_areas', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  code: varchar('code', { length: 20 }).notNull().unique(),
  type: varchar('type', { length: 50 }).notNull(), // 'terminal', 'yard', 'warehouse', 'roro', 'liquid'
  description: text('description'),
  coordinates: jsonb('coordinates'), // GeoJSON coordinates for OpenLayers
  metadata: jsonb('metadata'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

// Cargo Block Grids - Storage blocks within heap areas
export const cargoBlockGrids = pgTable('cargo_block_grids', {
  id: serial('id').primaryKey(),
  heapAreaId: integer('heap_area_id').references(() => heapAreas.id),
  name: varchar('name', { length: 100 }).notNull(), // 'Van1', 'R01', 'Bulk1', 'Liq1', etc.
  type: varchar('type', { length: 50 }).notNull(), // 'ground', 'rack', 'warehouse', 'roro', 'liquid'
  
  // Grid dimensions
  rows: integer('rows').notNull(),
  cols: integer('cols').notNull(),
  tiers: integer('tiers').default(1), // For rack storage
  
  // Spatial data for OpenLayers
  coordinates: jsonb('coordinates'), // GeoJSON polygon
  rotation: decimal('rotation', { precision: 5, scale: 2 }).default('0'), // degrees
  
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

// Grid Cells - Individual storage locations
export const gridCells = pgTable('grid_cells', {
  id: serial('id').primaryKey(),
  gridId: integer('grid_id').references(() => cargoBlockGrids.id),
  
  // Cell coordinates
  row: integer('row').notNull(),
  col: integer('col').notNull(),
  tier: integer('tier').default(1),
  
  // Cell identifier
  cellCode: varchar('cell_code', { length: 20 }).notNull(),
  
  // Cargo information
  cargoType: varchar('cargo_type', { length: 100 }),
  status: varchar('status', { length: 50 }).default('empty'), // 'empty', 'planned', 'allocated', 'occupied'
  
  // Multi-cell spanning
  isSpanningCell: boolean('is_spanning_cell').default(false),
  spanGroupId: varchar('span_group_id', { length: 100 }),
  
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const schema = {
  heapAreas,
  cargoBlockGrids,
  gridCells
};

