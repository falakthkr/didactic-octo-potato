# Collaborative Note-Taking App (Bloq)

A premium, real-time collaborative note-taking experience built with **Next.js 15**, **HeroUI**, and **Tiptap**.

![Bloq Preview](https://via.placeholder.com/1200x600?text=Bloq+App+Preview)

## 🚀 Key Features

### 💎 Premium User Experience
- **Glassmorphism Design**: Modern, translucent UI elements with background blurs.
- **Fluid Animations**: Smooth transitions using `framer-motion` for list items and interactions.
- **Floating Toolbar**: Context-aware editor toolbar that appears on hover, keeping the interface clean.
- **Interactive Sidebar**: Collapsible navigation with search, active states, and user profile.

### 📝 Powerful Editing
- **Rich Text Support**: Full markdown-like capabilities (Bold, Italic, Headings, Lists, Code, Quotes).
- **Prose Typography**: Carefully calibrated typography for optimal readability (`prose-lg`).
- **Real-time Sync**: Instant updates across tabs/windows simulating WebSocket behavior via `localStorage` events.

### 🛡️ Robust Architecture
- **Version History**: Automatic and manual versioning with a dedicated "Time Machine" drawer to restore past states.
- **Auto-Saving**: Visual indicators for saving status ("Saving...", "Saved to cloud").
- **Mock Collaboration**: UI elements showing "Active Users" to demonstrate how the app would look in a team setting.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI System**: [HeroUI](https://heroui.com/) + Tailwind CSS v4
- **Editor Engine**: [Tiptap](https://tiptap.dev/) (Headless ProseMirror)
- **Motion**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State**: React Hooks + LocalStorage Persistence

## 🏃‍♂️ Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Run Development Server**:
   ```bash
   npm run dev
   ```
3. **Open Application**:
   Visit [http://localhost:3000](http://localhost:3000)

## 🎨 Design Philosophy
The generic "todo-list" style was rejected in favor of a **"Productivity OS"** feel. We prioritized:
- **Focus**: The editor is the hero; chrome recedes when not needed.
- **Feedback**: Every action has a reaction (hover states, saving indicators).
- **Aesthetics**: Using `Inter` font stack and carefully selected spacing/colors for a professional look.

## 📦 Deployment
Ready for Vercel. Just push and deploy.
