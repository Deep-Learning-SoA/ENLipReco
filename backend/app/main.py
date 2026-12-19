"""Service status for the visual speech recognition backend."""

from fastapi import FastAPI

app = FastAPI(title="ENLipReco")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "model": "not configured"}
