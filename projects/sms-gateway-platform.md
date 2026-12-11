---
slug: sms-gateway-platform
title: SMS Gateway Platform
description: A central Go service that accepts messages from multiple SMS vendors and delivers them to customers with delivery tracking.
tags: Go, REST APIs, Redis, PostgreSQL, Retries
metric: Multi-vendor delivery · status tracking
diagram: gateway
---

# SMS Gateway Platform

## Overview

A central service that receives messages from multiple SMS vendors and delivers them to customers, with delivery tracking.

## Implementation

Developed a high-throughput SMS gateway in Go to unify multiple vendor integrations behind one service. Designed REST APIs for message submission, delivery tracking, and retries.

Redis and PostgreSQL store message data and provide quick access to delivery status.

## Stack

Go, REST APIs, Redis, PostgreSQL.
