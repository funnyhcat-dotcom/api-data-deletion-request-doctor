# Data deletion / erasure requests

This API supports GDPR, CCPA/CPRA, data subject privacy request, and right to be forgotten erasure flows.

## Flow and authorization

Submit, verify identity, process, and complete. Only an authenticated owner/admin with `privacy:delete` permission can submit a delete request. Identity verification requires email verification and proof of ownership.

```bash
curl -X POST https://api.example.com/v1/privacy/deletion_requests \
  -H 'Authorization: Bearer token' \
  -d '{"subject_id":"user_123","reason":"data_subject_request"}'
```

## Scope, exceptions, and timeline

Deletion scope includes personal data/PII, user profile, exports, sessions, and related records. Some records are anonymized, pseudonymized, tombstoned, soft deleted, or cascading deleted.

Exceptions include legal hold, tax retention, fraud/security logs, compliance obligations, and backup retention. Backups, snapshots, restore, and disaster recovery copies age out after 30 days and are not restored into active systems without reapplying deletion.

Processing SLA deadline is within 30 days.

## Status lifecycle and confirmation

Statuses: pending, verified, processing, completed, rejected, cancelled.

```json
{"id":"del_123","status":"completed","completed_at":"2026-01-15T00:00:00Z","request_id":"req_123"}
```

Completion sends an email confirmation, receipt, deletion certificate, webhook event, and notification callback. Audit log/audit trail records actor, request_id, trace, timestamp, and scope.

## Errors and appeals

Requests can be rejected for 403 missing authorization, 409 legal hold, or cannot delete conflict. Rejected requests include appeal instructions and support contact.
