# WatermarkAI

A full-stack watermarking application that lets you apply invisible and visible watermarks to **images**, **PDFs**, and **audio** files — then extract / verify them later.

| Layer             | Tech                                                                     |
| ----------------- | ------------------------------------------------------------------------ |
| Frontend          | Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, shadcn/ui |
| Backend proxy     | Next.js Route Handler (`/api/watermark`)                                 |
| Processing engine | Python 3.11+, FastAPI, PyMuPDF, Pillow, stepic, pycryptodome             |
| Auth & DB         | Supabase (Google OAuth + email/password)                                 |

---

## Prerequisites

| Tool        | Version                |
| ----------- | ---------------------- |
| **Node.js** | 18+                    |
| **npm**     | 9+ (bundled with Node) |
| **Python**  | 3.10+                  |
| **pip**     | latest                 |

---

## Project Structure

```
watermark-app/
├── app/                        # Next.js App Router pages & API routes
│   ├── api/watermark/route.ts  # Proxy — forwards uploads to Python engine
│   └── dashboard/playground/   # Playground UI (upload, preview, download)
├── components/                 # Shared UI components (shadcn/ui)
├── python-engine/              # FastAPI watermarking engine
│   ├── main.py                 # Entry point (uvicorn on :8000)
│   ├── AUDIO.py                # WAV steganography helpers
│   ├── requirements.txt        # Python dependencies
│   └── temp_processing/        # Ephemeral working directory (git-ignored)
├── next.config.ts
├── package.json
└── .env.local                  # Supabase keys (not committed)
```

---

## Getting Started

### 1 — Clone & install Node dependencies

```bash
git clone <your-repo-url>
cd watermark-app
npm install
```

### 2 — Set up the Python engine

```bash
cd python-engine

# Create a virtual environment
python -m venv venv

# Activate it
# Windows (PowerShell):
.\venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3 — Environment variables

Create a `.env.local` file in the project root with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

### 4 — Start both servers

You need **two terminals** running side by side:

**Terminal 1 — Python engine** (must start first)

```bash
cd python-engine
.\venv\Scripts\activate      # Windows
# source venv/bin/activate   # macOS / Linux
python main.py
```

> Runs on **http://localhost:8000**

**Terminal 2 — Next.js dev server**

```bash
npm run dev
```

> Runs on **http://localhost:3000**

### 5 — Open the app

Navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard) and head to the **Playground** tab to start watermarking files.

---

## How It Works

### Encrypt (Apply Watermark)

| File type            | What happens                                                          | Output format |
| -------------------- | --------------------------------------------------------------------- | ------------- |
| **Image (PNG)**      | Visible text overlay + stepic steganography                           | PNG           |
| **Image (JPG/WEBP)** | Visible text overlay (stego not possible with lossy formats)          | Same as input |
| **PDF**              | Visible diagonal watermark on every page + key stored in PDF metadata | PDF           |
| **Audio (WAV)**      | LSB steganography in audio samples                                    | WAV           |

A random 128-bit AES key is generated per file and returned in the `X-Watermark-Key` response header.

### Decrypt (Extract Watermark)

| File type       | What happens                              |
| --------------- | ----------------------------------------- |
| **Image (PNG)** | stepic decodes the hidden payload         |
| **PDF**         | Reads the watermark key from PDF metadata |
| **Audio (WAV)** | Extracts the LSB-encoded message          |

---

## Available Scripts

| Command            | Description                              |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Start the Next.js dev server (Turbopack) |
| `npm run build`    | Production build                         |
| `npm run start`    | Start the production server              |
| `npm run lint`     | Run Biome linter                         |
| `npm run lint:fix` | Auto-fix lint issues                     |
| `npm run format`   | Auto-format with Biome                   |

---

## License

Private — not open source.
