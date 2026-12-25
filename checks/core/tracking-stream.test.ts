/**
 * Live vehicle positions (`GET /v1/tracking/stream`): every event reaches its own listener, positions arrive typed, and a
 * closed connection comes back by itself.
 */
import assert from 'node:assert/strict';
import test from 'node:test';

import type { TrackingLivePositions } from '../../generated/models/TrackingLivePositions.js';
import { TrackingStream } from '../../src/armikom/tracking-stream.js';
import { EventStream } from '../../src/core/realtime.js';
import type { Transport } from '../../src/core/transport.js';
import { sseTransport, until } from './_harness.js';

const fastBackoff = { maxAttempts: Number.POSITIVE_INFINITY, baseDelayMs: 1, factor: 1, maxDelayMs: 2, jitter: 'none' as const };
const CAR = 'ca400000-0000-0000-0000-0000000000a1';

function streamOver(transport: Transport): TrackingStream {
  return new TrackingStream(
    new EventStream({ path: '/v1/tracking/stream', baseUrl: 'https://api.test', transport, backoff: fastBackoff }),
  );
}

test('tracking stream: positions, revoked, unavailable and ended reach their listeners', async () => {
  const positions: TrackingLivePositions[] = [];
  const revoked: string[][] = [];
  const codes: string[] = [];
  const reasons: string[] = [];
  const stream = streamOver(
    sseTransport({
      chunks: [
        `event: positions\ndata: {"complete":true,"items":[{"assetId":"${CAR}","location":{"lat":41.00827,"lon":28.97845,"fixTime":"2026-12-24T10:00:00Z"}}]}\n\n`,
        `event: revoked\ndata: {"assetIds":["${CAR}"]}\n\n: keep-alive\n\n`,
        'event: unavailable\ndata: {"code":"TRACKING.VIEW_LOG_UNAVAILABLE"}\n\n',
        'event: ended\ndata: {"reason":"rights-changed"}\n\n',
      ],
      keepOpen: true,
    }),
  );
  stream.onPositions((live) => positions.push(live));
  stream.onRevoked((ids) => revoked.push(ids));
  stream.onUnavailable((code) => codes.push(code));
  stream.onEnded((reason) => reasons.push(reason));

  stream.start();
  await until(() => reasons.length > 0, 2_000);
  await stream.dispose();

  assert.equal(positions.length, 1);
  assert.equal(positions[0]?.complete, true);
  assert.equal(positions[0]?.items?.[0]?.assetId, CAR);
  assert.equal(positions[0]?.items?.[0]?.location?.lat, 41.00827);
  assert.deepEqual(revoked, [[CAR]]);
  assert.deepEqual(codes, ['TRACKING.VIEW_LOG_UNAVAILABLE']);
  assert.deepEqual(reasons, ['rights-changed']);
});

test('tracking stream: after the server ended it, it connects again', async () => {
  let connects = 0;
  const transport: Transport = async (request) => {
    connects += 1;
    return sseTransport({ chunks: ['event: ended\ndata: {"reason":"token-expired"}\n\n'] })(request);
  };
  const stream = streamOver(transport);

  stream.start();
  await until(() => connects >= 2, 3_000);
  await stream.dispose();

  assert.ok(connects >= 2, 'the token of the first connection expired; the next one brings a fresh one');
});
