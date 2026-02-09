# Specification

## Summary
**Goal:** Build a public marketing website for an online teacher offering multi-language (Hindi, Kannada, English) and multi-subject online classes, with a clear way to contact/book.

**Planned changes:**
- Create a marketing site with coherent navigation linking to: Home, Subjects, Languages, About, Contact (or equivalent sections/anchors).
- Implement core content sections with structured, editable frontend data: Hero, About the Teacher, Languages Offered, Subjects Offered, Teaching Approach, FAQ (all copy in English).
- Apply a responsive, accessible warm/academic visual theme (neutral/earth tones; avoid blue/purple) with consistent typography and card-based sections.
- Add a Contact / Book a Class form collecting name, email, preferred language, subject, message, and optional preferred time; include validation and success/failure submission states.
- Backend (single Motoko actor): persist inquiries with timestamps and provide a query endpoint to list inquiries in reverse chronological order.
- Backend: add a Teacher Profile configuration model (name, short bio, languages list, subjects list) with a query endpoint; frontend fetches and renders it with placeholders if not configured.
- Add and reference local static generated brand assets (logo + hero illustration) from `frontend/public/assets/generated`.

**User-visible outcome:** Visitors can learn which languages (Hindi, Kannada, English) and subjects are offered, read about the teacher and approach, view FAQs, and submit a booking/contact request via a responsive form that confirms success or shows an error.
