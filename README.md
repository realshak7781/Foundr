
# ⚡ Foundr

> **Traditional job boards are dead. Reach founders directly.**

**Foundr** is a curated, zero-fluff directory of recently funded startups actively hiring—paired with verified founder & decision-maker emails and proven cold email templates that actually get replies.

---

### ✨ What’s Inside

* **Verified Founder Directory:** Curated startups with direct founder, CTO, and hiring team emails—no paywalls, no "reveal" friction, just instant one-click copy.
* **Multi-Contact Breakdown:** View every key decision-maker at a company alongside role type, location, remote policy, and experience requirements in a contained, sticky-header table.
* **Proven Cold Email Templates:** Built-in gallery of real cold emails that landed replies from founders (with proof screenshots and one-click copyable copy).
* **Editorial Minimalist UI:** Pure `#FFFFFF` canvas, floating glassmorphic navigation, hairline borders, and zero visual bloat.

---

### 🛠 Tech Stack

* **Framework:** React + TypeScript + Vite
* **Styling:** Tailwind CSS
* **Data Layer:** Structured JSON directory (`src/data/founders.json`)

---

### 🚀 Run Locally

```bash
# Clone the repo
git clone [https://github.com/Sharique955/Foundr.git](https://github.com/Sharique955/Foundr.git)
cd Foundr

# Install dependencies
npm install

# Start the dev server
npm run dev

```

---

### 📬 Updating the Directory

Add or edit startup entries directly in `src/data/founders.json` following the schema:

```json
{
  "id": "company-slug",
  "contacts": [
    { "email": "founder@company.com", "label": "Co-founder & CEO" }
  ],
  "company": "Company Name",
  "domain": "company.com",
  "type": "AI / ML",
  "location": "Bengaluru / Remote",
  "remotePolicy": "Remote",
  "experienceRequired": "0–2 yrs"
}

```

---

Designed, Built, and Backed by **[Sharique](https://x.com/Sharique955)** ↗


