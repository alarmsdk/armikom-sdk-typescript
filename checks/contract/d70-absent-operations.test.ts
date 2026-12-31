// D70 — these four operations are deliberately unbuilt. They are not gaps and
// must not be stubbed. If one appears in generated/, either the contract moved
// or somebody hand-wrote into the generated layer.
// Note: DeleteOperatorUser was removed from this list — it is now a real endpoint.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { repoRoot } from './_helpers';

const ABSENT = [
  'GetRole',
  'GetSideControl',
  'GetSideSimCard',
  'GetSideMail',
] as const;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const p = join(dir, entry);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test('D70: the four unbuilt operations are absent from the pinned contract', () => {
  const spec = JSON.parse(
    readFileSync(join(repoRoot(), 'openapi/armikom-api.v1.json'), 'utf8'),
  ) as { paths: Record<string, Record<string, { operationId?: string }>> };

  const ids = new Set<string>();
  for (const ops of Object.values(spec.paths)) {
    for (const op of Object.values(ops)) {
      if (op && typeof op === 'object' && op.operationId) ids.add(op.operationId);
    }
  }
  // The count is a fact about the pinned contract, not about D70 itself. It is
  // here so a re-pin is a deliberate edit rather than something that slips in.
  // 394 -> 399: the five signal-relation-type operations, added with the relation
  // type/scope work. Re-pinned deliberately.
  // 399 -> 404: the five UiLayout operations (GET/PUT/DELETE user layouts,
  // GET/PUT layout templates). Re-pinned deliberately.
  // 404 -> 405: GetAdvisories, the read side of the LLM signal relation.
  // Re-pinned deliberately.
  // 405 -> 411: additional operations added on master. Re-pinned deliberately.
  // 411 -> 412: GetAdvisories endpoint added. Re-pinned deliberately.
  // 412 -> 416: CityEmergencyContact CRUD + expanded search. Re-pinned deliberately.
  // 418 -> 422: UI layout template pool endpoints (list, save/delete by id, active). Re-pinned deliberately.
  // 422 -> 423: BatchLinkMobileUserToSides — one user to many subscribers in a single
  // request, so a console linking a search result stops spending one call per row.
  // 423 -> 424: PUT replaceActionText — replace (not append) action text on a signal event.
  // 424 -> 425: PUT ReorderSignalExplanations — atomic reorder of signal explanations.
  // 425 -> 426: POST ExportSides — subscriber CSV/XLSX export.
  // 426 -> 427: POST BulkSendSms — bulk SMS to filtered subscribers.
  // 427 -> 431: dealer SMS/email, holiday partial times, model description, guard tours.
  // 431 -> 433: model description endpoint, holiday partial times, side status report.
  // Re-pinned deliberately.
  // 433 -> 437: field policy (D77) — field catalog, field-policy subjects, role field policy get/put.
  // 443 -> 450 -> 457: note explanations CRUD + quick-complete (273 paths).
  // 457 -> 464: signal rules CRUD + catalog + validate (277 paths).
  // 464 -> 477: report assistant + saved reports (D79, 286 paths).
  // 477 -> 479: MyAlarmSis signal comparison (288 paths).
  // 479 -> 481: release a delayed alarm back to the queue (290 paths).
  // 481 -> 485: tenant translation overrides, D82 (293 paths).
  // 485 -> 489: soft delete — side/contact delete previews, deleted sides, restore (297 paths).
  // 489 -> 491: receiver monitoring-centre fallback get/replace (298 paths).
  // 491 -> 497: mobile agreement admin endpoints (301 paths).
  // 497 -> 499: ChangeSideNo, GlobalSearchCounts (303 paths, api-v1.58).
  // 499 -> 500: BatchResetMobileUserPasswords; directory MC filter fields (304 paths, api-v1.59).
  // 500 -> 503: holiday list (G-79/G-80); alarm list MonitoringCenterId (306 paths, api-v1.60).
  // 503 -> 504: CancelClosingDelay (G-45, 307 paths, api-v1.61).
  // 504 -> 507: Disable/Enable mobile user, LogoutMobileUserDevices (310 paths, api-v1.63).
  // 507 -> 509: Get/SetUserCustomers — customer-limited operators, D86 (311 paths, api-v1.65).
  // 509 -> 517: message templates — definitions, CRUD, preview, effective (316 paths, api-v1.68).
  // 517 -> 519: recently closed alarms — list, restore (318 paths, api-v1.71).
  // 519 -> 524: communication types — list, get, create, update, delete (320 paths, api-v1.72).
  // 533 -> 537: per-task model selection, AI usage and credit, D90 (328 paths, api-v1.77).
  // 537 -> 538: copilot LLM completion (D90) and ServiceType.defaultStatement (329 paths, api-v1.78).
  // 538 -> 539: GET /v1/copilot/operator-extensions (D95) and Dealer.description (330 paths, api-v1.80).
  // 539 -> 544: business sectors — list, get, create, update, delete (332 paths, api-v1.81).
  // 544 -> 545: POST /v1/auth/impersonate/{userId} (D96, 333 paths, api-v1.82).
  // 545 -> 548: AI instruction texts — GET/PUT /v1/admin/llm/prompts, GET /v1/copilot/prompts (D97, 335 paths, api-v1.83).
  // 548 -> 549: GET /v1/copilot/call-context speech hints (D98, 336 paths, api-v1.84); dealer list gains city/district names and a districtId filter.
  // 549 -> 556: subscriber labels — list/create/update/delete label, get/set a subscriber's labels, batch label (D99, 340 paths, api-v1.86).
  // 556 (unchanged): callback dial — DialRequest.mode, operator mobilePhone (D100, 340 paths, api-v1.87).
  // 556 -> 560: per-subscriber IVR rules — list/create/update/delete (D101, 342 paths, api-v1.88).
  // 560 (unchanged): dealer SMS profile — Dealer.smsSettingId, SmsSetting providerType/messageType (api-v1.89).
  // 560 (unchanged): dealer PBX outbound prefix — Dealer.pbxPrefix (api-v1.90).
  // 560 -> 565: shared subscriber number pools — list/get/create/update/delete, MonitoringCenter.sideNoPoolId (344 paths, api-v1.91).
  // 565 (unchanged): onlyDaytimeCall, batch update fields (api-v1.92, api-v1.93).
  // 565 -> 570: remote support — start/join session, push/get frames, end (D104, 348 paths, api-v1.94).
  // 570 -> 571: remote support pointer — PointInSupportSession (D104, 349 paths, api-v1.95).
  // 571 -> 573: free SMS — ListSmsSenders, SendFreeSms (D105, 351 paths, api-v1.97).
  // 573 -> 574: remote support live connection — CreateSupportLiveTicket (D106, 352 paths, api-v1.98).
  // 574 -> 582: support tickets — Start/Push/Submit/Cancel/List/Get/GetChunk/Update SupportTicket (D107, 357 paths, api-v1.99).
  // 582 -> 583: test SMS through a centre's saved SMS settings — SendMonitoringCenterTestSms (D108, 358 paths, api-v1.100).
  // 583 -> 584: test e-mail through a centre's saved mail settings — SendMonitoringCenterTestMail (D109, 359 paths, api-v1.105).
  // 584 -> 586: bulk subscription end date — PreviewSideEndDateBatch, ApplySideEndDateBatch (AR-98, api-v1.108).
  // 586 -> 589: grid batch save for subscriber contacts/users/zones — BatchSaveSideContacts, BatchSaveSideUsers, BatchSaveSideZones (AR-97, 364 paths, api-v1.110).
  // 589 -> 661: vehicle tracking, /v1/tracking/* (D115, 416 paths). Branch feat/vehicle-tracking, not frozen yet.
  // 661 -> 674: WhatsApp connection and conversations (D119, 427 paths, api-v1.112).
  // 674 -> 677: operator activity — sessions, events, export (D120, 430 paths, api-v1.113).
  // 677 -> 690: scheduled reports (AR-102, 10), bulk working-hours tolerances (AR-95, 2), mobile agreement versions (AR-80, 1); 440 paths, api-v1.114.
  // 690 unchanged: optional notify switches for services (D126), api-v1.115.
  // 690 -> 691: move a subscriber to another monitoring center (D129), 441 paths, api-v1.117.
  // 691 -> 695: per-subscriber mobile push rules — list/create/update/delete (D130, 443 paths, api-v1.118).
  // 695 -> 697: SMS rule template for many subscribers, preview and apply (D131), 445 paths, api-v1.119.
  // 697 -> 699: notification rule template (SMS, e-mail, mobile, IVR), preview and apply (D132), 447 paths, api-v1.120.
  // 699 -> 703: bulk termination and bulk closing delay, preview and apply (D138), 451 paths, api-v1.122.
  assert.equal(ids.size, 703, 'operation count moved off the pinned contract');
  for (const opId of ABSENT) {
    assert.ok(!ids.has(opId), `${opId} is present in the spec — D70 says it must not be`);
  }
});

test('D70: nothing in generated/ references the four unbuilt operations', () => {
  const root = repoRoot();
  const files = walk(join(root, 'generated')).filter((f) => /\.(ts|md)$/.test(f));
  assert.ok(files.length > 300, `expected the full generated tree, saw ${files.length} files`);

  const hits: string[] = [];
  for (const file of files) {
    const src = readFileSync(file, 'utf8');
    for (const opId of ABSENT) {
      const method = opId.charAt(0).toLowerCase() + opId.slice(1);
      // Word-boundary match on both casings; avoids matching e.g. getRoles.
      if (new RegExp(`\\b(${opId}|${method})\\b`).test(src)) {
        hits.push(`${file.slice(root.length + 1)} :: ${opId}`);
      }
    }
  }
  assert.deepEqual(hits, [], 'D70 operations leaked into the generated layer');
});
