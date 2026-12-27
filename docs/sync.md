# Accounts, synchronization and scheduling

## Identity boundary

The app uses the ChatGPT Sites identity contract through [app/chatgpt-auth.ts](../app/chatgpt-auth.ts). A signed-in session supplies the user ID and email and may provide the full name. The ID keys the learner’s data. The name is used for display. The application database stores neither the sign-in email nor the full name. It has no password table or separate login form.

On a Sites host, an unsigned session goes through `/signin-with-chatgpt` and returns to the current reading or study route. Local development uses the Sites plug-in’s simulated identity on loopback. A standalone preview without the gateway can use local browser storage. That profile is marked as device-only and cannot sync between devices. A lost signed-in session does not fall back to a local identity.

The server trusts the identity headers inserted by the hosting gateway. Anyone who can reach an unprotected copy of the worker directly could supply those headers. Do not expose a standalone test worker to the public internet. Keep the built app behind the trusted gateway and verify that it strips identity headers supplied by clients.

## State and write rules

The `DB` D1 binding and local migrations use the same schema.

| Table             | Purpose                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------- |
| `learners`        | User key, random profile ID, revision, latest acknowledgement, preferences and ordered bookmarks    |
| `memories`        | One serialized FSRS memory per user and permanent card ID                                           |
| `days`            | Counts of new, learning and review attempts plus the four ratings per local calendar day            |
| `reviews`         | Immutable timestamped rating log with model version, FSRS review information and active preferences |
| `hidden`          | Per-user card visibility, independent of memory, bookmarks and content                              |
| `profile_updates` | Up to 128 recent changes and their receipts per account for synchronization                         |

The full curriculum, sections, topics, Wiki articles, individual reading groups and cross-linked material use the same permanent card IDs. Topic completion is derived from the visible deck and stored memories. A topic needs at least one visible card and every visible card must have been rated. Completion counts exposure to the material. It does not estimate mastery. Adding new material can reopen a topic. Restoring a hidden card brings back its existing interval and history. No other learner’s deck changes.

Wiki article keys are allowed only for bookmarks. A review that starts on an article uses the union of the underlying topics and sends ratings under the original card IDs. Following a link, revealing the answer or turning back to the question does not write a review. The active side and session count are kept in the tab for browser Back. A changed review count invalidates a previously revealed answer.

The profile API checks the signed-in identity, profile ID, expected revision and valid card IDs. It rejects invalid grades, early or stale attempts, hidden cards and requests past a daily limit. A D1 batch commits the memory, day counts, review log and revision together. Each write checks the same revision before the final increment. Simultaneous edits trigger a refresh. A settings sheet merges unrelated preference changes and reports conflicts on the same field.

Active windows refresh every 30 seconds and on focus, visibility, connection and history restoration. Unchanged profiles need only a version check. A returning device receives only changes since its last revision when all of them are available. It applies them in order to a copy of the current profile. First visits, account switches, revisions more than 128 changes behind and gaps in the sequence trigger a full snapshot. Expiring a change from this window leaves the review history and current profile intact.

A write has a random receipt. If its response is lost, the client checks for that receipt at the expected revision. This can confirm a rating even if a second device has already made another change. The client never blindly replays a review. The app uses the worker clock for signed-in schedules. Signed-in changes need a working connection.

## FSRS settings

[lib/study.ts](../lib/study.ts) uses the FSRS-6 model, standard weights and scheduler middleware supplied by `ts-fsrs`. The scheduler updates each learner’s card stability, difficulty, stage and due time on every saved rating. Default model weights stay fixed. The app does not fit separate weight vectors from review history. Both preview and grading use the same scheduling parameters.

| Preference        | Default                  | Behaviour                                               |
| ----------------- | ------------------------ | ------------------------------------------------------- |
| Target retention  | 90%                      | 70–99%, used when FSRS computes the next interval       |
| New cards per day | 20                       | 0–500, shared across the curriculum                     |
| Reviews per day   | 200                      | 0–9,999. Learning and relearning steps remain available |
| Card order        | Reviews first            | Due learning steps take priority in either order        |
| Learning          | 1 and 10 minutes         | Alternatives are 5 minutes or 10 and 30 minutes         |
| Relearning        | 10 minutes               | After a lapse                                           |
| Maximum interval  | 36,500 days              | Affects newly scheduled intervals                       |
| Time zone         | Detected on first access | Saved IANA zone with Toronto fallback                   |
| Appearance        | System                   | Light and dark overrides sync to the profile            |

The initial prompt uses the signed-in clock as soon as the profile arrives. The elapsed calendar days used by FSRS and the daily counters use the learner’s time zone. A browser with older time-zone data may be unable to display a saved IANA zone. In this case the app announces a Toronto-time fallback and offers a supported replacement. The stored preference and server limits still use the original zone until the learner changes it. Timestamps and minute steps stay absolute. Fuzzing is disabled. A preference change affects queue selection immediately and scheduling on subsequent reviews. It does not rewrite earlier reviews.

## Verification before publication

The local suite uses a simulated gateway and local D1. The production build and tests do not create or publish a site.

When a signed-in site is eventually available, check gateway identity, the `DB` binding and migrations on that host. Verify on two devices with one account that a rating in a shared topic changes the same card in global study, a hidden card stays hidden, a bookmark follows the learner, and a settings change survives a fresh session. Use a second account to verify isolation. Sign out and check that the old profile is no longer visible. Check physical iPad, phone, Mac and Windows keyboard and touch behaviour alongside the automated browser tests.
