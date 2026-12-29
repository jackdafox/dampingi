# Requirements traceability — Phase 1

Screen IDs below are provisional screen areas for planning, not an approved screen inventory. Phase 3 will define the authoritative inventory and map final IDs.

| ID | Parent/client need | Requirement | Provisional screen areas | Acceptance check |
|---|---|---|---|---|
| REQ-01 | Understand service fit before booking. | Explain service, online eligibility, suitability, duration, fee placeholder, and deliverables. | SRV-01, SRV-02 | User can identify what the service includes and whether online eligibility is confirmed or still a placeholder. |
| REQ-02 | Trust the professional information. | Show only approved, verified background or an explicit placeholder. | PSY-01 | No unverified credential, testimonial, or specialization is presented as fact. |
| REQ-03 | Choose a suitable appointment. | Select service, date, and time and review them together before payment. | BKG-01, BKG-02, BKG-03 | Selected service, date, time, time zone, and fee placeholder agree across summary and next step. |
| REQ-04 | Understand payment outcome. | Simulate success, pending, failure, and retry without real payment. | PAY-01, PAY-02, PAY-03 | Each selectable state has a clear next action; retry preserves the selected service and slot. |
| REQ-05 | Provide relevant information after payment. | Collect approved fictional child details, consultation goals, and demo consent after simulated payment. | INT-01, INT-02, INT-03 | Intake follows paid demo state; fields are visibly fictional and no unapproved data is required. |
| REQ-06 | Recover if intake is interrupted. | Allow a returning user to resume incomplete intake. | APT-02, APT-03, INT-01–03 | Reopening the appointment restores the unfinished step and previously selected booking details. |
| REQ-07 | Know appointment status and next steps. | Confirm appointment and provide a persistent details view. | APT-01, APT-02, APT-03 | User can reopen an appointment and distinguish confirmation from pending payment or incomplete intake. |
| REQ-08 | Find the simulated meeting. | Expose meeting access through the appointment’s selectable demo state only. | APT-03, APT-04 | Reopening the appointment restores access to the simulated meeting state; no live URL is used. |
| REQ-09 | Understand report timing and availability. | Distinguish pending from released fictional reports. | RPT-01, RPT-02 | Pending state cannot be mistaken for a released result; sample content is labeled fictional. |
| REQ-10 | Know what to do after a report. | Link a released sample report to approved follow-up, referral, or rebooking information. | RPT-02, RPT-03 | A released sample report offers a clear next step; referral details are not fabricated. |
| REQ-11 | Keep booking selections consistent. | Preserve appropriate state through back navigation and payment retry. | BKG-03, PAY-03, INT-01 | Service, slot, placeholder fee, and fictional demo identity remain consistent after retry/back navigation. |
| REQ-12 | Use the prototype on a phone. | Provide responsive, accessible mobile-first interaction and clear status/error feedback. | All MVP screens | No horizontal overflow at target mobile sizes; controls have labels/focus; status is not conveyed by color alone. |

## Open dependencies

- REQ-01, REQ-03, REQ-05, REQ-07, and REQ-09 depend on practice answers about services, fees, scheduling, consent, reports, and release timing.
- REQ-05 and any teen/adult flow depend on the account, consent, and report-access model.
- REQ-10 depends on approved referral/follow-up content.
- Screen IDs remain provisional until Phase 3.
