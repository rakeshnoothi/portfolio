## Overview

A central service that receives messages from multiple SMS vendors and delivers them to customers, with delivery tracking.

## Implementation

Developed a high-throughput SMS gateway in Go to unify multiple vendor integrations behind one service. Designed REST APIs for message submission, delivery tracking, and retries.

Redis and PostgreSQL store message data and provide quick access to delivery status.
