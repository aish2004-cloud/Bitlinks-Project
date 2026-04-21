# 🔗 BitLinks — URL Shortener

> A fast, secure, and user-friendly URL shortener built with **Next.js**, **MongoDB**, and **Tailwind CSS**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-bitlinks--project.vercel.app-blue?style=flat-square&logo=vercel)](https://bitlinks-project.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 📖 About

**BitLinks** is a modern URL shortener that lets users convert long, unwieldy URLs into short, clean, shareable links. It supports custom aliases, requires no login, and respects user privacy — no tracking, no ads.

---

## ✨ Features

- 🔗 **Instant URL Shortening** — Paste a long URL and get a short link in seconds
- ✏️ **Custom Aliases** — Create personalized short links with your own memorable codes
- 🛡️ **Privacy-First** — No user tracking, no analytics, no login required
- 📋 **One-Click Copy** — Easily copy shortened links to clipboard
- 📱 **Responsive Design** — Works seamlessly on desktop and mobile
- ⚡ **Fast Redirects** — Zero-latency redirection powered by Vercel's edge network

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) | Full-stack React framework (frontend + API routes) |
| [MongoDB](https://mongodb.com/) | Database for storing URL mappings |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Vercel](https://vercel.com/) | Deployment & hosting |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://mongodb.com/) instance (local or [Atlas](https://cloud.mongodb.com/))
- [Git](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/2000Deba/BitLinks.git
   cd BitLinks
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

   > Replace `your_mongodb_connection_string` with your actual MongoDB connection URI.

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser** and visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
BitLinks/
├── app/                  # Next.js App Router pages
│   ├── api/              # API routes (shorten, redirect)
│   ├── page.tsx          # Home page
│   └── layout.tsx        # Root layout
├── components/           # Reusable UI components
├── lib/                  # Database connection & utilities
├── public/               # Static assets
├── .env.local            # Environment variables (not committed)
├── tailwind.config.js    # Tailwind CSS configuration
└── next.config.js        # Next.js configuration
```

---

## 🌐 Deployment

The easiest way to deploy BitLinks is on [Vercel](https://vercel.com/):

1. Push your code to GitHub
2. Import the repository on [vercel.com](https://vercel.com/)
3. Add environment variables in the Vercel project settings:
   - `MONGODB_URI`
   - `NEXT_PUBLIC_BASE_URL` (set to your Vercel deployment URL)
4. Click **Deploy** 🎉

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m "Add your feature"`
4. Push to your fork: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please open an issue first for major changes to discuss what you'd like to change.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👤 Author

**Aishwarya Ajabe** — aish2004-cloud

---

<p align="center">Made with ❤️ using Next.js & MongoDB</p>
