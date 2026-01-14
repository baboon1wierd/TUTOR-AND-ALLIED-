# TUTOR-AND-ALLIED-
Tutor & Allied Solutions — One‑Stop Education Technology Platform

A premium, Kenyan‑focused, service‑industry landing page and SaaS foundation for schools, educators, parents, and institutions. Built to showcase demos, drive conversions, and support M‑Pesa payments with a full marketing funnel.


---

✨ Overview

Tutor & Allied Solutions delivers modern, secure, and scalable digital systems for the education sector in Kenya, including:

School websites

Learning Management Systems (LMS)

School webmaster & admin systems

Homeschooling software

Library management systems

Student registry & records

Biometric attendance systems

Teacher, student & parent portals


This repository contains the marketing landing page + demo simulations that act as the entry point to the full platform.


---

🎯 Goals

Present an expensive, enterprise‑grade SaaS feel

Localize design and messaging for Kenyan schools

Provide interactive demo simulations for each service

Implement a full conversion funnel (Discover → Demo → Pay → Deploy)

Prepare for M‑Pesa (Daraja API) integration



---

🧱 Tech Stack

Frontend: React (Vite)

Styling: Tailwind CSS

State & UI: Component‑based architecture

Payments: M‑Pesa (STK Push – simulated, backend‑ready)

Deployment: Vercel / DigitalOcean



---

📁 Project Structure

tutor-allied-solutions/
│
├── public/
│   ├── images/            # Hero, demos, testimonials, Kenyan visuals
│   ├── icons/
│   └── favicon.ico
│
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── DemoSimulator.jsx
│   │   ├── FunnelSteps.jsx
│   │   ├── Stats.jsx
│   │   ├── Reviews.jsx
│   │   ├── Pricing.jsx
│   │   ├── MpesaCTA.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/             # Page‑level views
│   │   ├── Home.jsx
│   │   ├── Demos.jsx
│   │   ├── Pricing.jsx
│   │   └── Contact.jsx
│   │
│   ├── data/              # Static demo data
│   │   ├── services.js
│   │   ├── demos.js
│   │   ├── stats.js
│   │   └── reviews.js
│   │
│   ├── utils/             # Helpers & integrations
│   │   ├── mpesa.js
│   │   └── analytics.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md


---

🧩 Key Features

🔹 Hero & Branding

High‑impact hero section

Kenyan‑inspired color palette

Conversion‑driven CTAs


🔹 Services with Demo Simulations

Each service includes a clickable demo modal simulating real workflows such as:

Student enrollment

Attendance marking

LMS course access

Library book issuing


🔹 Full Marketing Funnel

Visual and functional funnel stages:

1. Awareness


2. Demo


3. Onboarding


4. M‑Pesa Payment


5. Deployment


6. Ongoing Support



🔹 M‑Pesa Payments

STK Push UI simulation

Phone number input

Amount confirmation

Success receipt screen


> Backend‑ready for Safaricom Daraja API integration.



🔹 Reviews & Trust Signals

Kenyan school testimonials

Realistic stats & KPIs

Authority‑building copy



---

🎨 Design Principles

Premium SaaS aesthetic

Clean typography & spacing

Glassmorphism & soft shadows

Mobile‑first responsiveness

Subtle Kenyan identity (not cliché)



---

🚀 Getting Started

1. Install Dependencies

npm install

2. Run Development Server

npm run dev

3. Build for Production

npm run build


---

🔐 M‑Pesa Integration (Production)

To enable real payments:

Create a Node.js backend

Integrate Safaricom Daraja API

Secure credentials using environment variables

Handle callbacks via webhooks



---

🗺️ Roadmap

Multi‑tenant SaaS backend

Role‑based access (Admin / Teacher / Student / Parent)

Real‑time analytics dashboard

SMS & WhatsApp notifications

Offline‑first school access



---

📄 License & Copyright

© 2026 Tutor & Allied Solutions. All rights reserved.

This project and its contents may not be copied, modified, or redistributed without explicit permission.


---

🤝 Contributing

Contributions are welcome for:

UI improvements

Accessibility

Performance optimization

Demo workflows


Please open an issue or submit a pull request.


---

📞 Contact

Tutor & Allied Solutions
Empowering Kenyan Education Through Technology


---

From Chalkboard to Dashboard.
