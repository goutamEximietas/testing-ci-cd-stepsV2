# Database Schemas Documentation

## Overview
This document provides detailed descriptions of the PostgreSQL schemas for Orders, Inventory, Stock Adjustments, and Warehouse Tasks.

## Tables
- orders
- inventory
- stock_adjustments
- warehouse_tasks

## Relationships
- stock_adjustments references inventory

## Indexes and Triggers
- Indexes on key columns for performance
- Triggers to update timestamps on modification
