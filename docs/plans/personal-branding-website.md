# Ali Bayat Mokhtari Personal Website

## Summary

Build a responsive, single-page SvelteKit portfolio for recruiters, potential clients, and engineering peers. Use the CV and PRD for professional details; LinkedIn could not be accessed, so no profile details will be inferred from it.

## Implementation Changes

- Initialize a SvelteKit app with a dark-first editorial design, a light theme option, responsive navigation, accessible interactions, and search and social metadata.
- Present Ali’s introduction, experience, selected projects, skills, education, and contact details. Use only claims supported by the CV or PRD; describe projects through verified contributions rather than invented outcomes.
- Add `POST /api/contact` as a SvelteKit server endpoint. Accept `name`, `email`, optional `company`, `inquiryType`, and `message`; validate required fields and inquiry type, then email valid inquiries to the address in the CV using SMTP configured through environment variables.
- Return clear success and validation, rate-limit, or delivery errors. Add a honeypot and basic rate limiting. Keep inquiries private; the receiving mailbox is the record of submissions.

## Test Plan

- Check portfolio content, navigation, theme switching, responsive layout, metadata, keyboard access, and form feedback.
- Check API handling for valid submissions, missing or malformed fields, unsupported inquiry types, spam controls, successful email delivery, and delivery failure.

## Assumptions

- Use the CV email address as the inquiry recipient and require SMTP credentials at runtime.
- Use the CV and PRD as the source of truth; use the portrait image provided by Ali and omit unverified achievements and LinkedIn-only content.
- Inquiry retention is through email delivery; no database or admin dashboard is included.
