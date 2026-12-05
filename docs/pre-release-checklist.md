# Pre-release checks: privacy, accessibility and operations

Do not merge or deploy this branch with the assumption that it certifies compliance. Default mode does not collect personal data through the application form, and shows the existing phone alternative. The test fixtures must never be used in production.

## Before re-enabling collection

- Confirm the legal name of the controller and the email for access/correction requests. Set `NEXT_PUBLIC_APPLICATION_CONTROLLER` and `NEXT_PUBLIC_APPLICATION_PRIVACY_EMAIL` to the verified values.
- Confirm that the notice accurately describes the actual recipients, purposes and US processing, including what happens to submissions after EmailJS relays the message. Check the actual mailbox/CRM recipients, retention/deletion and who can access them. Confirm whether a more extensive notice is required for other channels; the appointment provider is separate.
- Map EmailJS processing and onward transfer. Have the business verify the applicable lawful transfer basis, written recipient commitments and processor arrangement; do not infer that the provider's terms are sufficient. Check origin allowlist (apex and, if necessary, www), template field mapping and server-side abuse controls. Test one non-personal submission into a sandbox mailbox before production.
- Only then set `NEXT_PUBLIC_APPLICATION_FORM_ENABLED=true` for the production build if authorized. The client-side in-flight guard is for accidental duplicates and does not replace provider-side controls.

## Before declaring accessibility or releasing

- Verify entity status and applicable accessibility duties or documented exemption, then test the actual experience against applicable Israeli Standard 5568: keyboard-only, screen reader, mobile/zoom, contrast, videos and the third-party appointment journey. Approve the factual physical accessibility arrangements and contact details before writing the accessibility statement. Do not declare full conformance solely from automated checks.
- Check the published course success guarantee and whether sales are concluded by phone/online. Confirm applicable consumer disclosures and cancellation procedures with the business.
- Verify separate GitHub administrator controls: require pull requests and passing checks for main, restrict deploy branch writers, review Dependabot/secret scanning/members, and preserve CNAME and .nojekyll on Pages. Review Google Maps Static API-only and referrer restrictions in Cloud Console before enabling the embedded map; the directions link works without the key.
- Build both form configurations, run `npm run test:export` with matching environment variables and rerun audit. The CI workflow does not publish anything. Remaining noncritical findings do not imply this static site is secure; triage them separately. Before deploy, verify public asset URLs, map fallback, canonical/favicons if the SEO branch is included, consent wording, and deployment rollback.

## Official references

- Privacy Protection Authority: [notice at collection](https://www.gov.il/he/pages/duty_to_notify), [outsourcing](https://www.gov.il/he/pages/data_security_outsourcing), [transfers overseas](https://www.gov.il/BlobFolder/legalinfo/infoabroad/en/infoabroad.pdf).
- [EmailJS privacy terms](https://www.emailjs.com/legal/privacy-policy/) and [Google Maps key security](https://developers.google.com/maps/api-security-best-practices).
- Commission for Equal Rights: [accessibility](https://www.gov.il/he/pages/website_accessibility?chapterIndex=8), [accessibility statement](https://www.gov.il/he/pages/declaration_website_accessibility).

## Verification recorded on 2026-12-05

- Static export passed in fallback mode and in enabled mode with fictional controller fixtures. Browser tests at 390 px and 1280 px checked labels and keyboard focus, rejected an invalid phone without a request, and exercised minimized payload, success/reset and failure/retained input against mocked EmailJS responses. No real lead was sent.
- Follow-up axe-core scan of the built site at 390 px and 1280 px, including the lazily loaded gallery, reported no automatic WCAG A/AA violations in the tested states after fixing SVG semantics and adding 31 photo descriptions. Color contrast, visible label/name matching and video captions still require manual review. The scan did not cover the external booking flow or constitute a legal accessibility audit.
- `npm audit --omit=dev` reported zero known findings in the current dependency tree after removing unused dependencies, updating Next and pinning a tested patched PostCSS override. Periodically verify whether upstream Next allows dropping that override.

## Preview follow-up

- The decorative hero video uses a static poster, starts only on request, and can be paused and resumed with its keyboard-accessible control. This addresses the automatic-motion issue, not accessibility of all the other videos or the booking flow.
- Before live delivery, verify whether EmailJS template history is enabled. Consider disabling it once confirmed appropriate. The provider’s log retention is separate from retention in the receiving business mailbox or CRM. Review the actual arrangement before changing provider settings.
