# Course material rights review

The web application code and course documents are distinct works. The repository
has no confirmed project-wide open-source license. Do not apply a software
license to PDFs, original course materials, teacher handouts, or third-party
images unless their respective rights holders have authorized redistribution.

`content-rights-inventory.json` inventories **all currently tracked PDF files**
by SHA-256, grouping only byte-identical duplicates. Every item is deliberately
marked **unverified**: a filename, educational purpose, optimized copy, or
local access is not proof of redistribution permission.

Before the next public distribution:

1. Identify the creator/rightsholder and source of each PDF hash. For original
   notes, confirm they do not reproduce protected textbook/teacher content.
2. Record the explicit redistribution permission or applicable license evidence.
3. Mark a hash `redistributable` only when the rightsholder and evidence are
   verified. Any modified/optimized PDF is a new hash requiring review.
4. For unverified/prohibited material, keep it private or replace it with a
   rights-cleared summary; do not assume that changing a GitHub license makes
   the content lawful.
5. Run `npm run audit:content-rights` before publishing. It deliberately fails
   for missing, changed, unverified or denied documents. This is a review gate,
   not an automatic permission check. Existing deployment is not modified by
   this remediation; the maintainer must decide what to remove or restrict.

For app code, separately confirm the license choice and ownership before adding
an open-source LICENSE. PDF.js and other libraries retain their own terms.

No PDF body was examined or modified in this inventory.
