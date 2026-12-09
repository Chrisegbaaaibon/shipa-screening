# Shipa Backend Engineer Screening — B1

TypeScript solution for finding the latest status of each shipment from duplicate and unordered scan events.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm test
```

## Approach

Use a Set to track processed event IDs and a Map to maintain the latest event for each shipment. Process the input once, skipping duplicate IDs and replacing the stored event when a newer timestamp is found. Return a mapping from shipment ID to status.

For the supplied example, the result is:

```json
{"S1":"delivered","S2":"picked_up"}
```

- Time: O(n), assuming average constant-time hash operations.
- Space: O(u + s), where u is the number of unique events and s is the number of unique shipments.
- Duplicate IDs are assumed to represent identical events. Timestamps are normalized numeric values in a common unit. In production, epoch milliseconds are appropriate; the sample tests use minutes within a single day.
- Equal timestamps are resolved deterministically using lexicographic event ID order. This does not establish actual event chronology; an authoritative sequence number would be preferable in production.

Tests cover the supplied example, duplicate and out-of-order events, empty input, a single event, equal timestamps, and 100,000 events.
