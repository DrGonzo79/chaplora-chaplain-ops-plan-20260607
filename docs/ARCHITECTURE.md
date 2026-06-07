# Architecture — Chaplora

## Principles
- Minimum necessary PHI; prefer patient reference tokens and unit/case metadata.
- Audit everything: schedule edits, visit-log changes, exports, access.
- Mobile-first for chaplains on rounds; admin-first for directors.
- Export-first before integration-first.

## Suggested stack
- Frontend: Next.js/React, Tailwind, PWA mobile install.
- Backend: TypeScript service on Node or Python FastAPI.
- Database: Postgres with row-level tenant scoping.
- Auth: SSO/SAML later; email magic links and MFA for pilot.
- Hosting: HIPAA-ready cloud path if PHI is stored; otherwise de-identified MVP can start simpler.

## Data model
- Organization, facility, unit.
- User, role, chaplain_profile, competency, language, faith_tradition.
- Shift, rotation, swap_request, on_call_ack, escalation_rule.
- Visit, patient_reference, family_contact_role, distress_score, intervention_type, follow_up_task.
- Report, export_job, audit_event.

## AI/model strategy
Do not generate pastoral advice. Useful AI is administrative:
- summarize de-identified shift handoffs;
- detect missing fields before report export;
- classify visit themes for leadership dashboards;
- draft non-clinical monthly impact narratives from structured data.

## Security / compliance
- BAA-ready vendor stack before storing PHI.
- Encryption at rest/in transit.
- Tenant isolation and RBAC.
- Immutable audit trail.
- Retention controls by hospital policy.
- Export watermarking and access logs.

## Observability
Track page latency, notification delivery, on-call acknowledgement time, failed exports, sync errors, and audit-log anomalies.
