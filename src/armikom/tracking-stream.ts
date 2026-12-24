/**
 * Live vehicle positions — `GET /v1/tracking/stream`, typed.
 *
 * Unlike `/v1/stream` this feed carries the data itself, because a position is
 * out of date by the time a nudge has been answered with a request. The server
 * checks the caller's right to every position again and again while the stream
 * runs, so three of the events are about taking positions away: a consumer that
 * only handles `positions` keeps showing a vehicle whose alarm was closed.
 */
import {
  TrackingLivePositionsFromJSON,
  type TrackingLivePositions,
} from '../../generated/models/TrackingLivePositions.js';
import type { Unsubscribe } from '../core/observable.js';
import type { EventStream } from '../core/realtime.js';

export const TrackingEvents = {
  /** Positions. With `complete: true`, everything shown so far that is not in it goes away. */
  POSITIONS: 'positions',
  /** Forget these vehicles' positions: the alarm was closed, or a right ended. */
  REVOKED: 'revoked',
  /** No positions for now (service or view log unavailable); the next `positions` ends it. */
  UNAVAILABLE: 'unavailable',
  /** The server closes the connection. The stream reconnects by itself, with a fresh token. */
  ENDED: 'ended',
} as const;

export class TrackingStream {
  constructor(readonly events: EventStream) {}

  get status() {
    return this.events.status;
  }

  start(): void {
    this.events.start();
  }

  stop(): void {
    this.events.stop();
  }

  dispose(): Promise<void> {
    return this.events.dispose();
  }

  onPositions(listener: (positions: TrackingLivePositions) => void): Unsubscribe {
    return this.events.on(TrackingEvents.POSITIONS, (event) => listener(TrackingLivePositionsFromJSON(event.data)));
  }

  /** Remove these vehicles from the map. */
  onRevoked(listener: (assetIds: string[]) => void): Unsubscribe {
    return this.events.on<{ assetIds?: string[] }>(TrackingEvents.REVOKED, (event) => listener(event.data.assetIds ?? []));
  }

  /** `code` is an error code such as `TRACKING.VIEW_LOG_UNAVAILABLE`. */
  onUnavailable(listener: (code: string) => void): Unsubscribe {
    return this.events.on<{ code?: string }>(TrackingEvents.UNAVAILABLE, (event) =>
      listener(event.data.code ?? 'TRACKING.UNAVAILABLE'),
    );
  }

  /** `reason` is `token-expired` or `rights-changed`. Clear the map; a new `positions` event follows if there is still a right. */
  onEnded(listener: (reason: string) => void): Unsubscribe {
    return this.events.on<{ reason?: string }>(TrackingEvents.ENDED, (event) => listener(event.data.reason ?? ''));
  }
}
