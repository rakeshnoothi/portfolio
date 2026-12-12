Apache Kafka is an **open-source distributed event streaming platform** used to build real-time, high-performance data pipelines and streaming applications.

Okay, I know that definition is not very useful on its own. Let's break it down.

## The what?

**Event streaming** is the process of collecting, storing, and transporting data in real time as events happen.

**Distributed** describes a system made up of independent nodes (servers) that work together over a network to provide reliability, scalability, and fault tolerance.

## For what?

Kafka is used when systems need to ingest, store, and process large volumes of real-time data with high throughput and low latency.

## Putting it all together

Kafka is a distributed system of brokers that stores event streams and lets producers and consumers work with those streams independently. This makes it possible to scale data production and consumption without tightly coupling every service.

![Kafka topic partitions distributed across brokers](https://media.licdn.com/dms/image/v2/D5612AQGjcUnfsIaSPA/article-inline_image-shrink_1500_2232/B56Zli.YXYKMAU-/0/1758302144575?e=1798675200&v=beta&t=C57k2haE_sKMa1foTlH-m2MXFiGgkyEc5oJ4_gWbYJY)

*Kafka topic partitions*

## A bit of terminology

1. **Topic:** A named category where messages are stored, such as `orders`, `payments`, or `cart`.
2. **Producer:** An application that writes or publishes messages to a topic.
3. **Consumer:** An application that reads or subscribes to messages from a topic.
4. **Broker:** A Kafka server that stores and serves data. Multiple brokers form a cluster and distribute data and workload.
5. **Partition:** A topic is split into smaller ordered logs called partitions. Partitions enable parallelism and allow a topic's data to be distributed across brokers.
6. **Offset:** A message's position within a partition. Consumers use offsets to track how far they have read.
7. **Consumer group:** A group of consumers that work together as one logical application.

## Kafka topics and partitions

Producers write records to topic partitions. A producer can provide a key, which the configured partitioner uses to select a partition. Without a key, the producer's partitioner selects one; the exact strategy depends on the client and its configuration.

Consumers read records from partitions and track their position using offsets. Within a consumer group, each partition is assigned to at most one consumer at a time.

Partitions allow consumers in the same group to process records in parallel. They also let topic data be distributed across brokers, rather than being limited to one server. Replication across brokers helps keep the data available when a broker fails.

## Consumer groups

A consumer group is a set of consumers with a shared group ID. It represents one logical application or service, such as a shipping service or a billing service.

Consumers in the same group can process different partitions in parallel. Kafka assigns partitions among the group members. For example, with 10 partitions and 5 consumers, each consumer can be assigned 2 partitions. If a consumer leaves or fails, Kafka rebalances the assignments among the remaining consumers.

Two consumers in the same group do not simultaneously read the same partition. A separate consumer group can independently read the same topic for a different use case.

## Leaders and followers

For each partition, Kafka assigns a leader broker that handles requests for that partition. Follower brokers replicate the leader's data. If a leader fails, Kafka can elect a follower as the new leader, helping keep the partition available.

Producers and consumers do not usually need to choose a partition leader manually. A client requests cluster metadata, then sends its request to the broker that leads the relevant partition. If leadership changes, the client can refresh its metadata and continue.

## Final thought

Kafka is not just another tool; it is a design space full of trade-offs. Understanding topics, partitions, and consumers helps make those trade-offs clearer when building systems that need to move data reliably.

> **“Keep exploring, keep coding, and stay curious!”**
