# DSGCI Website Redesign — Sales & Handover Guide

## 1. Can you sell it?
**Yes.** You built the new design, layout, admin dashboard, and deployment setup from scratch. You are selling your **design, development, setup, and training service**—not someone else's trademark.

Before final launch under their official domain (`dsgci.com`):
- Get the owner's written approval on all text, logos, and project photos.
- Replace stock placeholder photos with DSGCI's real project photos.
- Connect a free **Supabase** account under **their** email so the admin login is truly secure and owned by them.

---

## 2. Suggested Pricing (Philippines Market / Freelance)

| Package | What's Included | Suggested Price |
| :--- | :--- | :--- |
| **Starter (Static Redesign)** | Live mobile-friendly site (Home, About, Services, Projects, Testimonials, Contact), free hosting setup | **₱15,000 – ₱25,000** (~$260 – $440) |
| **Standard (Recommended)** | Everything in Starter + **real Admin Panel** (Supabase free tier), photo upload, project/review editor, **Visit & Review Dashboard**, 1 revision round | **₱30,000 – ₱50,000** (~$520 – $880) |
| **Full Package** | Everything in Standard + custom domain setup (`dsgci.com`), SEO basics, real project photos uploaded, 1-hour staff training, 30-day support | **₱55,000 – ₱85,000** (~$960 – $1,500) |
| **Optional Monthly Care** | Content updates, backup checks, minor tweaks, monthly visit report | **₱2,000 – ₱5,000 / mo** (~$35 – $90 / mo) |

> **Tip for pitching:** Start with the **Standard** package. Show them that **hosting is ₱0/month** on GitHub Pages / Cloudflare Pages + Supabase Free Tier.

---

## 3. How to Pitch It (Short Message Template)

> Hi [Owner / Manager Name],
>
> I put together a free modern preview of the **DSG Construction Inc.** website so it looks great on mobile and is much easier to update:
> - **Live Demo:** https://yohaneeee.github.io/dsgci-redesign/
> - **Admin & Analytics Demo:** https://yohaneeee.github.io/dsgci-redesign/admin.html
>
> What's new:
> - Clean mobile-friendly design with your company history, services, and Antipolo contact details
> - Easy **Admin Panel** to add project photos, project details, and client testimonials anytime
> - Built-in **Dashboard** to track site visits, reviews, and contact inquiries
> - Runs on **₱0/month free hosting** (GitHub Pages / Cloudflare Pages)
>
> Would you be open to a quick 10-minute walkthrough this week?

---

## 4. Demo Checklist (During Your Call)
1. Open the **live public site** on your phone and laptop to show mobile speed.
2. Scroll through **About DSGCI**, **Services**, **Featured Projects**, **Testimonials**, and **Contact**.
3. Open **`admin.html`**, type any demo passcode, and add a **test project** or **test testimonial** live.
4. Go back to the home page and show the **Visits / Reviews / Projects** counter updated.
5. Mention that once approved, you will switch `admin.html` to a real secure **Supabase** login owned by them.

---

## 5. Handover Checklist (After They Say Yes)
1. Collect **50% deposit** before final customization and **50% on handover**.
2. Create (or have them create) their own free **GitHub** and **Supabase** accounts.
3. Run `supabase-schema.sql` in their Supabase project and connect the public URL + anon key in `app.js`.
4. Upload DSGCI's **official logo and real project photos**.
5. Point their domain (`dsgci.com`) to GitHub Pages or Cloudflare Pages.
6. Give a short **15–30 minute walkthrough** showing how to add projects, photos, and reviews.
7. Send a 1-page handover note with the live links and repo location (never send passwords over plain chat).
