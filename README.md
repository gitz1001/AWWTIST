# 🎨 AWWTIST — AI-Powered Art Generator

> Turn any photo into AI art — anime, pixel, 3D, cartoon, cyberpunk, pastel, monochrome. In seconds.

Built by **AE (Edgar Baobaoen Jr.)** | Powered by Stable Diffusion via Hugging Face

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, TypeScript, Tailwind CSS v4 |
| Backend | Python 3.12, FastAPI |
| AI Engine | Hugging Face Inference API (free tier) + Pillow fallback |
| Deployment | Vercel (frontend) + Railway (backend) |

---

## Getting Started

### Prerequisites
- Node.js 18.17+ (v22 recommended)
- Python 3.10+ (v3.12 recommended)
- npm

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

### Backend Setup
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# → http://localhost:8000
```

### Environment Variables
1. Copy `frontend/.env.example` → `frontend/.env.local`
2. Copy `backend/.env.example` → `backend/.env`
3. Get a free Hugging Face API token at https://huggingface.co/settings/tokens

---

## Art Styles

| Style | Description |
|---|---|
| 🎌 Anime | Studio Ghibli-inspired cel-shaded artwork |
| 👾 Pixel Art | 16-bit retro game style |
| 🧊 3D Render | Octane render, volumetric lighting |
| 💥 Cartoon | Comic book, bold outlines |
| ⚫ Monochrome | High contrast black & white |
| 💜 Neon/Cyberpunk | Blade Runner, neon glow |
| 🌸 Pastel | Soft watercolor, dreamy tones |

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/styles` | List available art styles |
| POST | `/generate` | Generate AI art from image |

---

## License

MIT © AE (Edgar Baobaoen Jr.)
