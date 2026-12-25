/**
 * Layer 3 — Armikom.Api ergonomics.
 *
 * §01 L-4: this layer adds no behaviour, only sugar. Everything here is a thin
 * binding between the generated transport and the core runtime.
 */
export * from './client.js';
export * from './auth.js';
export * from './errors.js';
export * from './reference.js';
export * from './stream.js';
export * from './tracking-stream.js';
