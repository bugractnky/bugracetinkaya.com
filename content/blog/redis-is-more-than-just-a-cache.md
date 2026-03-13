---
title: "Redis Is More Than Just a Cache"
date: "2024-06-09"
excerpt: "Redis is not just a cache. It's a message queue, pub/sub system, and even a lightweight job scheduler. Here’s how I discovered its true power."
tags:
  - redis
  - backend
  - architecture
  - devops
---

It all started with a simple docker-compose.yml file. I added Redis thinking, “Just a cache, to make things faster.” And I moved on. But things changed. Redis turned out to be not just a cache, but also a message queue, a pub/sub system, and at times, even a standalone data store.

## What Redis Is—and What It Isn’t

Redis (Remote Dictionary Server) is an in-memory data structure store. But it’s not just a plain key-value store. It supports rich data types like lists, sets, hashes, sorted sets, and streams.

And yes, since it runs in memory, it’s fast. But to call Redis "just fast" is like saying Picasso "draws decent cartoons."

## Where Is Redis Used?

The first place I encountered Redis was for session caching. You store auth tokens there, let them expire in 15 minutes—clean and simple.

But dig a little deeper, and Redis reveals its many faces:

- **Rate Limiting:** Perfect for limiting API requests. It’s one of the most widely used tools for that purpose.
- **Pub/Sub:** Need lightweight messaging between microservices but don’t want to set up Kafka? Redis has your back. Not massively scalable—but reliable.
- **Queue:** For background job queues, Redis can act as the engine. A few RPUSH and BLPOP commands later, you're writing async workers.
- **Leaderboard:** Building a game or social app? With ZSET, you can build sorted ranking systems in minutes.

## From My Own Experience

It was the second week of my internship at VBT. The team kept talking about things like “retry logic,” “dead letters,” and “delayed job processing.” I had read about these concepts in theory—but seeing how they actually worked inside a production system was something else entirely.

One day I got this task:

> “Some operations should not be executed immediately. They need to be processed after a delay. We don’t want to spin up an entire message queue system. We need a lightweight, quick solution.”

My first thought? “Let’s do it with a cron job and a database field like executeAt. Check every 5 minutes.”
But that falls apart quickly with multiple workers. And judging by the looks I got, I could tell they were silently saying: “If you say ‘cron’ one more time...”

Then a teammate said, “Why not Redis?”

To be honest, up until that moment, I only used Redis for caching tokens and user sessions. But turns out, Redis—with its Sorted Set data type and TTL capabilities—can handle time-based job scheduling beautifully.

Here’s what we did:

1. Each task to be processed later was added to a Redis ZSET (sorted set).
2. The score was the desired execution time (as an epoch timestamp).
3. A simple worker would poll Redis using ZRANGEBYSCORE to fetch tasks whose time had come.

No cron. No extra queue system.
Redis handled time logic and blazing-fast retrieval like a champ.

That system ended up using Redis not just as a buffer—but also as a task queue and a lightweight retry handler. At the end of that day, I went home with a smile, realizing I had just used Redis for far more than caching. I even caught myself thinking:
“I’ve seriously underestimated Redis all these years.”

### Bonus: Redis-Powered Delayed Task Processing

Here's the core logic behind that system:

```sh
# Add a task
ZADD job_queue 1720468800 "task_123"

# Worker fetches ready tasks
ZRANGEBYSCORE job_queue -inf current_timestamp

# Remove task after processing
ZREM job_queue "task_123"
```

That’s it. No RabbitMQ. No cron. Just Redis.

## Conclusion

Realizing that Redis is more than just a cache is like seeing a tool for what it truly is. Used right, it simplifies your architecture. Used wrong, it can make things messy. But one thing’s certain: knowing Redis opens up a new level in backend development. 