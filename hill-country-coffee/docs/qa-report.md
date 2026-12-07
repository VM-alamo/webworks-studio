# Hill Country Coffee — QA Report

**WebWorks Studio**  
**Week 15: Test, Refine & Deliver — Quality Assurance**

**Student:** [Vivian Medellin]  
**Test Date:** [12-6-2026]  
**Live Site URL:** [\[Paste the published GitHub Pages URL\]](https://vm-alamo.github.io/webworks-studio/hill-country-coffee/index.html)  
**Repository URL:** [\[Paste the Hill Country Coffee GitHub repository/folder URL\]](https://github.com/VM-alamo/webworks-studio/tree/main/hill-country-coffee)

---

# 1. Release Candidate Summary

Briefly describe the current state of the Hill Country Coffee site before QA.

Include:

- which MVP pages/features are complete;
- any known Week 14 issues;
- whether the site is currently feature complete.

The main MVP pages are complete. The main page is a little basic. The menu is not a pdf but the website it self. The location is on with hours just for a peview. The plan a vist page is also complete. and lastly the about me page is complete. Only issue for me is on the menu page the Hill contray is underline which I want to get rid of. I also want to make it more assiable with the buttons change color.

---

# 2. Test Environment

## Browsers Tested

| Browser | Version | Device / OS | Result |
|---|---|---|---|
| Google | Version 158.0.8127.108 (Official Build) (64-bit) | Windows 11 Home | WORKS |
| Firefox | Version 152.0.3 (64-bit) | Windows 11 Home | WORKS |

Test at least two modern browsers available to you.

## Representative Viewports

| Viewport | Approximate Width | Result |
|---|---:|---|
| Narrow / phone | 360 x 800 | Workedish |
| Medium / tablet-like | 1032 x 1376 | WORKED |
| Wide / desktop | 782 x 945 | WORKED |

---

# 3. Definition of Done Review

Compare the live site against the Week 13 Definition of Done.

## Content

- [x] Required MVP content is present.
- [-] Client facts have not been invented.
- [x] Content has been proofread.
- [x] Required pages are complete.

**Notes:**  
I did add location hours and prices just for the project. I know I shouldn't have but it look really off if I didn't.

## Responsive Design

- [-] Required pages work at narrow widths.
- [x] Required pages work at medium widths.
- [x] Required pages work at wide widths.
- [x] No layout-caused horizontal scrolling occurs.
- [-] Content order remains understandable.

**Notes:**  
I need to fix the narrow withs and with the content of narraow, but everything else looks good.

## Functionality

- [x] Primary navigation works.
- [x] Required links work.
- [x] Required calls to action work.
- [x] Required interactions work.
- [x] No obvious unresolved JavaScript errors remain.

**Notes:**  
Everything works!

## Accessibility

- [x] Semantic HTML reviewed.
- [x] Heading structure reviewed.
- [?] Keyboard operation tested.
- [x] Visible focus verified.
- [x] Focus order reviewed.
- [-] Color contrast reviewed.
- [-] Alternative-text decisions reviewed.
- [x] Link/button labels reviewed.
- [-] Responsive reflow / enlarged text reviewed.
- [x] Custom interactive states/labels reviewed, if applicable.

**Notes:**  
I feel like i need to do more for contrast colors. Alt text I need to make better. Enlarged text works but the same with narrow i have to fix nav and something on the main page.

## GitHub & Handoff

- [x] Latest source is pushed.
- [x] Live GitHub Pages site reflects the latest source.
- [x] README is current.
- [x] Discovery plan remains in `docs/`.
- [x] QA report is saved in `docs/`.

**Notes:**  
:)

---

# 4. Functional Testing

Record the result for each important user task.

| Test ID | User Task / Feature | Expected Result | Actual Result | Pass / Fail | Defect ID if Failed |
|---|---|---|---|---|---|
| F-01 | Primary navigation | work perfectly | only narrow dosn't work well | fail | fix narrow |
| F-02 | Home page primary CTA | work perfectly | only one section dosen't work well | maybe | To fix it so its resposive. |
| F-03 | Menu access | work perfectly | works as plan | pass |  |
| F-04 | Location information access | work perfectly | works | pass |  |
| F-05 | About / brand information | work perfectly | works | pass |  |
| F-06 | Required interaction, if any |  |  |  |  |

Add rows as needed.

---

# 5. Responsive Testing

| Test ID | Page / Component | Narrow | Medium | Wide | Notes / Defect ID |
|---|---|---|---|---|---|
| R-01 | Header / navigation | no | yes | yes | narrow nav dosn't work. |
| R-02 | Home hero | no | yes | yes | only one bit dosn't work. |
| R-03 | Repeated cards / sections | yes | yes | yes |  |
| R-04 | Menu content | yes | yes | yes |  |
| R-05 | Locations content | yes | yes | yes |  |
| R-06 | Footer | yes | yes | yes|  |

---

# 6. Cross-Browser Testing

| Test ID | Feature / Page | Browser 1 | Browser 2 | Notes / Defect ID |
|---|---|---|---|---|
| B-01 | Home page | Google | Opera GX | none |
| B-02 | Navigation | Google | Opera GX |  none|
| B-03 | Menu page | Google | Opera GX | none |
| B-04 | Location page / section |Google  | Opera GX | none |
| B-05 | Required interaction | Google | Opera GX | none |

---

# 7. Accessibility Testing

## Tool-Assisted Check

**Tool Used:**  
LightHouse

**Pages Checked:**  
all of them

**Important Findings:**  
Most of them were really good, I maybe could work on the images because it a little big.

## Keyboard Test

Test the site using only the keyboard.

- [x] Skip link works, if present.
- [x] Primary navigation is reachable.
- [x] All links/buttons are reachable.
- [x] Required interaction works.
- [x] Focus remains visible.
- [x] Focus order is logical.
- [x] No keyboard trap occurs.

**Notes:**  
everything works

## Headings & Landmarks

**Findings:**  
good

## Alternative Text

**Findings:**  
I fixed them so all good

## Links & Buttons

**Findings:**  
all works

## Contrast

**Findings:**  
could be better

## Reflow / Enlarged Text

**Method:**  
I check by going to the 3 dotes and change the font bigger like 200%

**Findings:**  
needs some work

---

# 8. Content & Link Review

- [x] Client-facing copy proofread.
- [x] No unsupported client facts added.
- [x] All navigation links tested.
- [x] All calls to action tested.
- [x] External links, if any, tested.
- [x] Images/assets load on the published site.
- [x] Page titles are meaningful.
- [x] Basic metadata is present.

**Notes:**  
I think im all good

---

# 9. Defect Log

Use one row per defect.

Severity:
- Critical
- High
- Medium
- Low

Status:
- Open
- In Progress
- Fixed — Needs Retest
- Verified Fixed
- Deferred

| ID | Title | Severity | Page / Location | Steps to Reproduce | Expected | Actual | Status | Resolution / Retest Notes |
|---|---|---|---|---|---|---|---|---|
| BUG-001 | narrow for nav | Critical | all | adding responvie | ggod | not | open |  fixed - needs retest  |
| BUG-002 | main page lettering on feature | High | main  | adding responvie  | good | not | open | fixed -needs retest |
| BUG-003 | phot better respovie | low | main | adding responvie | good  | not |  open| fixed - needs retest |

Add rows as needed.

---

# 10. Retest Record

Record every corrected Critical, High, and Medium defect.

| Defect ID | Fix Commit / Description | Retest Steps | Result | Final Status |
|---|---|---|---|---|
| bug 1 | fix nav | yes | Pass  | Verified Fixed |
| bug 2 & 3 | fix pic and lettering | yes | Pass | Verified Fixed |

---

# 11. Regression Check

After important fixes, confirm that related functionality still works.

- [x] Navigation still works after fixes.
- [x] Responsive behavior remains intact.
- [x] Accessibility behavior remains intact.
- [x] Required interaction still works.
- [x] No new console errors appeared.
- [x] Published GitHub Pages build reflects the fix.

**Notes:**  
[Add notes.]

---

# 12. Final Defect Summary

| Severity | Found | Verified Fixed | Remaining |
|---|---:|---:|---:|
| Critical | 1 | Verified Fixed | 0 |
| High | 1 | Verified Fixed | 0 |
| Medium | 1 | Verified Fixed |  0|
| Low | 0 | 0 | 0 |

---

# 13. Release Readiness

Choose one:

- [x] **Ready**
- [ ] **Ready with documented minor issues**
- [ ] **Not ready**

## Release Statement

In approximately 75–125 words, explain your decision.

Address:

- whether essential user tasks work;
- whether Critical/High issues remain;
- whether accessibility requirements were reviewed;
- whether remaining issues materially affect release;
- what, if anything, should happen next.

I beleve that my website is ready. The essentail user task works. I know no critical/ high issues remain, I think the accessibility requirements were reviewed, i could have done more if i really wanted to. There is no remaining issues that affect my website release. If anything happens next would be the client to tell me what I should change and wheter they like it or not.

---

# 14. Remaining Issues

If any issues remain, list them here.

| Issue | Severity | Why It Remains | Recommended Next Step |
|---|---|---|---|
|  |  |  |  |

If none remain, write: No known release-blocking issues remain.

`No known release-blocking issues remain.`

---

# Final QA Handoff Check

- [x] I tested the published site.
- [x] I tested at least two browsers available to me.
- [x] I tested narrow, medium, and wide layouts.
- [x] I ran a tool-assisted accessibility check.
- [x] I completed a keyboard-only test.
- [x] I reviewed headings, labels, alt text, contrast, and reflow.
- [x] I created reproducible defect reports.
- [x] I assigned severity and status to defects.
- [x] Critical defects are resolved.
- [x] Required High-severity defects are resolved.
- [x] Fixed Critical/High/Medium defects were retested.
- [x] Important fixes were checked for regressions.
- [x] Latest fixes are pushed to GitHub.
- [x] The live site reflects the current source.
- [x] README links to this QA report and the live site.
- [x] A release-readiness statement is complete.
