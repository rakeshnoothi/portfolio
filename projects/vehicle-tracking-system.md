---
slug: vehicle-tracking-system
title: Vehicle Tracking System
description: Real-time fleet platform for monitoring vehicle locations, routes, and incidents across 100,000+ GPS devices.
tags: Go, Kafka, Redis, PostgreSQL, PostGIS, Prometheus, Docker
metric: "100,000+ devices · 90% lower query latency"
diagram: pipeline
---

# Vehicle Tracking System

## Overview

A real-time platform that helps fleet operators monitor vehicle locations, routes, and incidents.

## Data pipeline

Contributed to the backend pipeline that receives live data from more than 100,000 GPS devices:

`TCP ingester → normalizer → enricher → batcher → writer → database`

Kafka carries the stream through ingestion and processing. Go concurrency, retry topics with backoff, circuit breakers, and graceful shutdown help keep processing reliable under load.

## Geospatial performance

Optimized PostgreSQL and PostGIS queries using indexing and query execution analysis, reducing location-query latency by 90%. Redis supports near-real-time location updates, while PostGIS powers route tracking, arrival detection, geofence alerts, route-deviation alerts, and overspeeding alerts.

## Stack

Go, Kafka, Redis, PostgreSQL, PostGIS, Prometheus, Docker.
