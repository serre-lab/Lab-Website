# Add the arXiv link for the ConvSSM paper (Thomas, 2026-12-13)

Thomas asked in the inbox session for the new arXiv preprint to appear on the lab website.

Paper: "Recurrent vision in parallel: Spectral convolutional state space models"
(D. Linsley†, G. Dhimoïla†, A.K. Ashok, B. Kim & T. Serre). arXiv: 2612.15938,
https://arxiv.org/abs/2612.15938 (Drew Linsley announced it by email on 2026-12-12).

State: the record exists in `~/Work/personal/cv/data/publications_central.json`
(id `under-review-convssm-2026`, website section "Work in progress") with empty
`url`, `arxiv_id` and `preprint_date`, so the site lists it without a link.

Steps (rules: this repo's CLAUDE.md, "Publications data"):
1. In central only: set `arxiv_id` to `2612.15938`, `url` to `https://arxiv.org/abs/2612.15938`,
   and `preprint_date` from the arXiv listing. Keep the sentence-case title and the journal line.
2. `cd ~/Work/personal/cv && python scripts/sync_from_central.py`
3. `cd ~/Work/research/lab-website && python scripts/sync_from_central_publications.py`
4. Check the entry renders with the link (desktop and mobile), run the tests, commit both repos,
   and deploy the site the usual way.
5. Tell Thomas in one line that it is live, and delete this file.
