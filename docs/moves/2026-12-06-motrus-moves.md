# MOTRUS: six ideas for the next session

Written 2026-12-06, the night parts nine and ten of the glossary went live and their gate waited in the browser line,
as the starting point for the next MOTRUS session. Read it with `src/motrus/copy.ts`, `src/motrus/defense-copy.ts`,
`docs/EVIDENCE.md` and `C:\Users\Initi\ankras\SPEC-FLOWS.md`.

MOTRUS is his name for the move by which organizations adopt a security practice together. Each practice is written
as an Ankras card that says what it stops, when it fails and what the evidence shows, and a commitment binds only when
enough organizations have committed. The pages went live on 2026-11-12 (/MOTRUS, /ankras, /PAXT), and the work paused
there while StepSAFE built its checks, its glossary and its releases. Those three are what the ideas below build on.

Each idea starts from something already built and ends with a first step that fits in one session. Every number
carries the day it was read; read it again before it goes on a page. Nothing here is decided. The moves, their names,
the thresholds, the projects and every word on a page are his.

## 1. Start With Moves The Public Record Can Prove

StepSAFE's checks began on self-report: every answer was the project's own word, until they learned to read public
records (docs/EVIDENCE.md). MOTRUS can open where the checks ended up, with moves whose adoption anyone can check from a
public record, using reads the checks already make from the browser with no key and no server. Roughly in order of
what each costs the organization that adopts it:

1. Publish your Scorecard. A repository adds the OpenSSF Scorecard Action with its results published, and
   api.scorecard.dev then shows every check. On 2026-11-05, dashevo/dashcore-lib published results; dashpay/dash,
   dashpay/platform, dashpay/dashj, dashpay/dash-wallet, dashpay/dash-evo-tool and dashpay/dips did not. The cost is
   one workflow file.
2. Lock the domain. Registrar and registry locks on the project's domain; RDAP shows the statuses (the accounts
   check's domain-lock statement reads them today).
3. Keep the voting key apart. A masternode's voting key is a different key from its owner key, and the masternode list
   shows which is which. On 2026-11-12, at height 2,571,106, the reading made for PAXT found 1,583 of 2,046
   masternodes with the two apart; that count was not saved with the PAXT files (C:\Users\Initi\ankras\paxt\PAXT.md
   keeps the list's size), so read it again before it is used. The first Dash PAXT draft (dash-keys-apart.draft.txt in
   the same folder) is already about this. The PAXT reference reads the list from Node; whether a page can read it
   directly is untested.
4. Hold the treasury in 3 of 5. The first MOTRUS as drafted on /MOTRUS. The Dash explorer shows m of n once the
   address has spent (the treasury check's two-agree statement reads it today).

With moves like these, every light on the ring can be Shown, and the threshold can count Shown adoptions alone. A
commitment without a Shown adoption stays on the ring as a commitment.

The first step: write the four as Ankras drafts from the corpus, each naming the read that shows it, and read the
state of each today so the record starts with a dated "before". The measure: Shown adoptions per move, read again at
30, 90 and 180 days.

## 2. StepSAFE's Own Releases Are The First Card

StepSAFE already practices one card in public. Each release keeps its gate log in the repository, and the Release
workflow rebuilds the tagged commit, checks the live site file by file, finds the gate of that same build, and only
then signs SLSA build provenance (docs/RELEASE.md). That practice can be written as an Ankras card, with StepSAFE's own
releases as its first Shown evidence, before StepSAFE asks any project to adopt anything.

The card has to name its own failure, and tonight showed it: ships go live first and the gate follows when the browser
line allows, so parts nine and ten ran on production for hours before their gate came up. The next version closes the
gap. Gate the frozen build on this machine as now, deploy the same prebuilt files as a preview, check the preview file
by file, and promote that deployment only on green. Production then only ever serves a gated build. The cost is that
live waits for the gate, which is his call. With browser-lock version 5 the line is shorter than it was.

Then offer the card as a MOTRUS to Dash wallets and sites whose builds can be checked the same way. The measure: hours
per month that production served a build its gate had not passed, read from deployment created times and gate logs.

## 3. Rehearse The Move Before Making It

A shared move can fail while the practice itself is sound: one organization withdraws at the deadline, one commits and
does not adopt, two witnesses vouch for each other. StepSAFE trains the practices. Nothing in it trains the coordination
yet.

One room in The Practice would: a SoundMind Team runs a MOTRUS from proposal to result, and the eight attacks from
Built To Hold Under Pressure arrive as events (a fake organization, a last-minute withdrawal, committing without
adopting, colluding witnesses, an attempt to unmask one member, rushed emergency terms, a swapped screen, farmed
rewards). For each, the learner picks the rule that holds it. The room scores whether the move locks with real,
Shown adoption.

Built already: the room engine (probe-room.mts walks it) and its 14 rooms, among them the exchange room The Signature
Was Valid (src/content/practice/exchange-treasury.ts), and the eight attacks with their rules in
src/motrus/defense-copy.ts. The first step is that one room, every rule quoted from defense-copy.ts, with a walk in
the gate.

## 4. Turn Each Disclosed Incident Into A Room Within Days

/MOTRUS already lists this as planned: when a major incident is disclosed, it becomes a practice room within days, so
defenders rehearse it before attackers repeat it. Making it real takes a runsheet. From a public post-mortem: a room
built from the public record (the way the exchange room The Signature Was Valid draws on the February 2025 Bybit
theft), a version note on the Ankras card the incident tested, and, where the lesson is worth moving on together, a
draft MOTRUS. Every claim in the room is linked and dated, so it is Shown from the first day.

The first step: write the runsheet, then time one real run on the next public post-mortem against a first target of
72 hours from disclosure to a room that passes its walk. One run will show whether the target is right.

## 5. From The Vault To The Card

Modux Gauges' Outlier band, notch 7 and up, holds problems that only a MoTRUS model answers. A learner's MoTRUS
models live in an AES-GCM vault under their own passphrase (src/lib/motrus.tsx) and stay there. Give the learner
one door out, theirs to open: publish a model as a draft Ankras card, with what it stops and when it fails. Claude
reviews it first, as Gratus Gold already requires (src/content/modux/gratus.ts), and the card is hashed and reviewed
before it publishes, the rule in How A Card Stays True. Under the rewards proposal, a failure mode found earns five
times a linked source.

The hardest problems in the training would then feed new cards into the commons, and the learners who solve them
become the people who write the cards. Nothing leaves the vault unless the learner presses for it and enters the
passphrase. The first step: turn one vault model into the card schema's draft shape on the learner's device
(C:\Users\Initi\ankras\schema), with nothing sent anywhere.

## 6. Every Lesson Shows Its Receipts, And Teams Help Prove Them

The truth ratchet counts, across the corpus, how many research notes link their source with the day it was read
(probe-sources.mts, docs/TRUTH-RATCHET.json), and the count can only rise. Show it where a learner reads: each Step
gets a quiet line saying how many of its notes are linked and dated.

Then open the backlog to SoundMind Teams. Each unlinked note becomes a task a team can take, and so does each of the
326 words a Step names that have no entry and that nothing else in the course explains, and each of the 123 related
links that point to no entry (probe-terms.mts, read tonight). Two reviewers accept each contribution, as the defenses
require, and the ratchet moves only up. TRUST can pay for it once TRUST exists on Intuition; until then a release's
notes can credit each accepted contribution under the name its contributor chooses.

The first step: compute the per-Step count at build time and show it under each Step's sources. The measure is the
ratchet itself.

## What tonight taught that shapes these

- Reached is not the same as clickable. Part nine counted 39 entries as reached, and 8 of them could not be opened
  where they sat. MOTRUS has the same gap between a commitment and an adoption. Count the Shown adoptions, and keep
  commitments in a line of their own.
- A check counts from the source. Two walks broke because they held a typed "60 guides". A MOTRUS ring should read its
  count from the record on the day, the way the walks now read the outline.
- At its longest, the line for the one browser lock held thirteen sessions, and this gate's ticket waited more than
  three hours in it. The lock guarded one browser at a time; the scarce thing was memory. Version 5 shares by default,
  rations memory and gives a timing run the machine alone when it asks. A shared rule should guard the resource that
  is actually short, keep the line fair, and let a member ask for what its work needs. MOTRUS's own rules should be
  read against that.

## His decisions

- The names of every card and move above, and whether each becomes a MOTRUS at all.
- The first five projects, the thresholds and the dates.
- Claiming Ankras and MOTRUS on Intuition, and the custody of the insight pool.
- Whether production waits for the gate (idea 2).
- Whether Steps show their receipts in public (idea 6), and whether teams are credited by name before TRUST exists.
