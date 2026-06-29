# api-data-deletion-request-doctor

A zero-dependency CLI that audits data deletion / erasure request API documentation.

It checks deletion request flow, identity verification, deletion scope, exceptions and retention obligations, processing timeline, status lifecycle, API examples, confirmations, cascading delete/anonymization, backups, audit logs, webhooks, authorization, rejection/appeal errors, and privacy law context.

## Quick start

```bash
npx api-data-deletion-request-doctor docs/deletion.md
```

## Checks

- submit/verify/process/complete flow
- identity verification
- deletion scope and PII coverage
- legal holds and retention exceptions
- SLA/timeline
- request status lifecycle
- API/curl examples
- confirmation receipt/certificate
- cascading delete/anonymization/tombstones
- backup/snapshot behavior
- audit logs
- webhooks/notifications
- authorization/roles/scopes
- rejection and appeal paths
- GDPR/CCPA/privacy law context

## CI

```bash
api-data-deletion-request-doctor docs/deletion.md --min-score 85
```

## License

MIT
