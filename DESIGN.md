# Design Decisions – Conversation Session Service

This document explains the approach and reasoning behind the implementation.

---

## 1. How did you ensure idempotency?

Idempotency is enforced primarily at the database level instead of relying on application logic.

A unique index on `sessionId` ensures that the same session cannot be created more than once. Session creation uses an atomic upsert operation, so repeated requests simply return the existing session.

For events, a composite unique index on `sessionId` and `eventId` guarantees that duplicate event requests do not create multiple records.

---

## 2. How does the design behave under concurrent requests?

The design relies on MongoDB’s atomic operations and unique indexes.

If multiple requests attempt to create the same session or event concurrently, MongoDB ensures that only one succeeds. Other requests either return existing data or fail safely without corrupting state.

This removes the need for locks or in-memory coordination.

---

## 3. What MongoDB indexes did you choose and why?

- A unique index on `sessionId` to guarantee session uniqueness and support idempotent creation.
- A composite unique index on `{ sessionId, eventId }` to ensure event uniqueness within a session.
- An index on `{ sessionId, timestamp }` to efficiently fetch events in chronological order.

These indexes support both correctness and performance.

---

## 4. How would you scale this system for millions of sessions per day?

The service is stateless and can be horizontally scaled by running multiple instances.

MongoDB can be scaled using sharding, with `sessionId` as a natural shard key. Read replicas can be added to handle high read traffic.

---

## 5. What did you intentionally keep out of scope, and why?

Authentication, background jobs, and advanced optimizations were intentionally excluded to keep the solution focused on the core problem.

The goal was to demonstrate correctness, clean design, and safe concurrent behavior rather than feature completeness.

---

## 6. What would you improve next?

If given more time, I would add automated tests for concurrency and idempotency scenarios, improve input validation, and add structured logging for better observability.
