# Swarm report — silverstoneranchhomes.com

**Done predicate:** PASS/ISSUES/BLOCKED coverage of remaining Silverstone gaps on PR #26.  
**Shape:** 5-way partition · model Opus 5.5 high · Dec 8, 2026 (PT)

## Result table

| Worker | Slice | Status | Notes |
| --- | --- | --- | --- |
| A PSI verify | Preview mobile Lighthouse vs Perf-68 baseline | **ISSUES** | Perf 76 (+8), TBT −53%, TTI −70%; Calendly off critical path. Remaining: brass CTA contrast; LCP 3.0s one-sample |
| B Enclave copy | Silverstone-only positioning | **ISSUES → fixed** | Metro leaks in Footer/conversion/schema; patched in `2b03a49` |
| C Image coverage | Heading media registry vs disk | **PASS** | 36/36 present; ~30 still pre-redesign style (follow-up) |
| D Schema graph | Bugbot JSON-LD + robots | **PASS** | Brokerage split, LocalBusiness-only #business, Applebot-Extended blocked |
| E PR merge order | #25 vs #26 | **PASS** | No conflicts; #26 supersedes #25 tree; recommend #25 then #26 or merge #26 and close #25 |

## Issue one-liners

1. Brass (`#8a7a5c`) uppercase service CTAs fail contrast → darkened `--brass` + ink underlines on service CTAs.
2. Preview LCP 3.0s (speakable paragraph render delay) — re-check with ≥3 samples / post-merge PSI; not treated as proven regression from one sample.
3. ~30 section images still pre-redesign aesthetic; 21 files are 1280×720 vs declared 1920×1080.
4. PR #26 was mid-CI when worker E ran; re-check green before merge.

## Gaps / dropouts

None — all 5 workers returned.

## Merge (needs your yes)

A) Merge #25 then #26 once Cursor checks are green on latest head  
B) Merge #26 only and close #25 as superseded (same final tree)
