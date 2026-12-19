# ENLipReco

An English visual speech recognition research project. The goal is to turn silent video of a speaker into captions and showcase the work through a portfolio website.

## Current status

The `dev` branch contains a camera-preview interface and a minimal backend health endpoint. Lip-reading inference and live captions are not implemented yet. The browser requests video only and does not request microphone access.

## Run locally

The frontend requires Node.js and npm.

```sh
cd frontend
npm install
npm run dev
```

Open the local address printed by Vite and allow camera access. Camera access requires localhost or a secure HTTPS origin.

For the backend, use Python 3.10–3.12 and create a virtual environment.

```sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -e .
uvicorn app.main:app --reload
```

The service health endpoint is available at `http://127.0.0.1:8000/health`.

## Research direction

Evaluate a pretrained English visual-only [Auto-AVSR model](https://github.com/AV-LLM/AVSR) on silent video before integrating streaming. Verify model and dataset usage terms before public deployment. Measure word error rate and end-to-end caption latency on a consented test set. Introduce C++ where profiling demonstrates a useful improvement.

The OpenAI API key belongs in the local `.env` file and must stay server-side. No API integration is currently required for the camera preview or visual model baseline.
