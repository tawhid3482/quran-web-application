# Quran Explorer

A responsive Quran web application built for the job task using Next.js SSG, Tailwind CSS, and Node.js.

## Submission Links

- GitHub Repository: `PASTE_PUBLIC_GITHUB_REPO_LINK_HERE`
- Live Demo: `PASTE_VERCEL_OR_NETLIFY_LINK_HERE`
- Screen Recording: `PASTE_SCREEN_RECORDING_LINK_HERE`

## Features

- Surah list page with all 114 surahs
- Arabic and English surah names
- Individual ayat page for each surah
- Arabic text with English translation
- Search ayahs by translation text
- Responsive UI for desktop and mobile
- Settings sidebar with persistent reader preferences
- Arabic font selection with at least 2 options
- Arabic font size adjustment
- Translation font size adjustment
- Settings saved in `localStorage`

## Tech Stack

- Frontend: Next.js 15 with SSG
- Styling: Tailwind CSS 4
- Backend: Node.js + Express
- Data Source: Quran dataset collected from online sources and normalized into local JSON for static generation

## Project Structure

```text
.
|-- backend
|   `-- src
|-- frontend
|   |-- app
|   |-- components
|   |-- data
|   `-- lib
|-- scripts
`-- package.json
```

## How It Works

The production frontend is deployed as a static-friendly Next.js application and reads from the local Quran dataset inside `frontend/data/quran.json`. This keeps the live demo fast and simple for Vercel deployment.

The repository also includes a Node.js backend implementation in the `backend` folder as part of the task stack requirement.

## Local Development

### Prerequisites

- Node.js 18+ recommended
- npm

### Install dependencies

```bash
npm install
```

### Run frontend

```bash
npm run dev:frontend
```

Frontend runs on `http://localhost:3000`

### Run backend

```bash
npm run dev:backend
```

Backend runs on `http://localhost:4000`

## Build

From the project root:

```bash
npm run build
```

## Deployment

### Frontend

Deploy the `frontend` folder to Vercel.

- Framework Preset: `Next.js`
- Root Directory: `frontend`
- Build Command: `npm run build`

### Backend

The current live frontend does not depend on the backend for rendering or search, so backend deployment is optional for the demo. The backend code is included in the repository to satisfy the task stack requirement.

## Data Source

The Quran data was collected from online open sources and prepared into a local JSON file for use in static generation and client-side search.

Source reference included in dataset metadata:

- `https://github.com/risan/quran-json`

## Notes

- Please make sure the GitHub repository is public before submission.
- Please verify the live demo in incognito mode before sending it.
- Replace the placeholder links in the Submission Links section before submitting.
