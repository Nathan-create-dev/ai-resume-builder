# ResuMAI - AI-Powered Resume Builder

ResuMAI is a SaaS platform that helps job seekers build professional, ATS-optimized resumes in minutes using AI.

## Features

- **AI-Powered Generation**: Describe your experience and let our AI craft the perfect bullet points.
- **Modern Templates**: Choose from a variety of professionally designed templates.
- **Live Preview**: See your changes in real-time as you edit.
- **ATS Optimization**: Templates designed to pass through modern recruitment systems.
- **Easy Export**: Export your resume to PDF with a single click.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS 4.0
- **Backend**: Node.js, Express, Turso (SQLite)
- **AI**: OpenRouter (Gemini 2.0 Flash)
- **Routing**: React Router v7

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

- `src/pages`: Main application pages (Landing, Dashboard, Editor, Auth).
- `src/components`: Reusable UI components.
- `src/lib`: API client and utility functions.
- `src/assets`: Static assets like images and icons.
