# MetalWork Jobs — Full Legal Footer Build

Root-ready static GitHub Pages website.

Included:
- Free multilingual website job assistant (Sinhala, English, Polish, Russian, Tamil and Hindi)
- Candidate Privacy Notice
- EU Recruitment Data Notice
- Cookies & Device Storage Notice
- Copyright & Trademark Notice
- Legal Notice
- WhatsApp Group Rules
- Accessibility
- Copyright footer and privacy/safety summary

Important: extract this ZIP and upload all files and folders to the repository root. This package is a technical and transparency template, not a substitute for vacancy-specific legal advice or a controller-specific Article 13 notice.

## Website job assistant

The assistant is implemented in `chatbot.js` and `chatbot.css` and is loaded by `index.html`. It works directly on GitHub Pages without an API key or paid server. It helps visitors search the website's job list, explains the application process, gives document-safety guidance and directs candidates to the recruiter's WhatsApp.

This is a privacy-friendly guided assistant, not a generative AI service. It does not transmit or store chat messages on a server.


## Social-media job links
The website can preselect a vacancy from a Facebook, WhatsApp, TikTok, Telegram or LinkedIn post by adding a `job` query parameter. Example:

`https://priyantha-dev.github.io/metalwork-official.github.io/?job=MIG%2FMAG%20Welder`

A category can also be opened with `?category=Painter`. The application form never sends automatically; the candidate reviews the prepared WhatsApp message and presses Send in WhatsApp.

## Browser autofill
The form includes standard autocomplete fields for full name, email, country and city. Browsers may offer their own autofill. Candidates can also opt in to save their profile locally on the current device.

## Final job-card content update
- Accommodation is shown once in the hero benefits, not repeated on every job card.
- Every job card focuses on role-specific experience, skills and suitability.
- The Bus Driver card states: “We can help candidates obtain Code 95 where required.”
- Salary, city, working hours and current vacancy conditions are shared in the related social-media post and confirmed by the recruiter.


## Version 17 updates
- Android-safe WhatsApp application text without emoji replacement characters.
- Plain-text, emoji-free WhatsApp application messages with LF line breaks for reliable Android, iPhone, Web and desktop rendering.
- Profile-matching notice moved to the top of every job card.
- Added role summary, typical work, experience and suitability details for all 34 jobs.
- Bus Driver support wording for Code 95 remains included.


## ACC SERVICE job catalogue update — November 2026

The active homepage catalogue (`window.MW_JOBS`) contains **only 18 current role types** in three groups:
- Warehouse & Logistics (6)
- Production & Operations (9)
- Technical & Specialized Roles (3)

The previous catalogue entries have been removed from the active job list. Job application selection, Quick Apply, WhatsApp enquiry links, and the Recruitment AI assistant use the updated catalogue. Polish and Russian job-detail translations are aligned to all 18 records; Ukrainian and Spanish continue to use the site's Google Translate language layer.


## Language support

The site includes English, Polish, Ukrainian, Russian and Spanish language options. Ukrainian and Spanish job-card content is stored locally in `site-job-i18n.js`; core interface translations are built into `site-i18n.js`. No Google Translate script is loaded. The active catalogue contains 18 jobs.


## Translation QA status (2026-11-05)

- ACC SERVICE brand retained.
- Job catalogue: 18 active roles; detailed job records exist in English, Polish, Ukrainian, Russian and Spanish.
- Ukrainian and Spanish built-in dictionaries cover the reviewed navigation, core application interface, key safety labels, and legal/privacy section headings.
- Long-form legal/privacy paragraphs that do not yet have reviewed Ukrainian or Spanish equivalents fall back to the English source text. Do not describe the legal pages as fully translated until those paragraphs receive human linguistic/legal review.
- No Google Translate script or external translation widget is loaded.


## Ukrainian and Spanish translation completion

The Ukrainian (`uk`) and Spanish (`es`) site dictionaries now include all English source keys from the Polish source dictionary, including the application interface, accessibility, device storage/cookies, copyright and trademark notice, safety and authenticity, WhatsApp group rules, candidate privacy notice, EU recruitment data notice and legal notice. Job-card records are also available in both languages for all 18 active vacancies. These are editorial translations, not a substitute for review by a qualified Polish privacy/legal professional before publication.
