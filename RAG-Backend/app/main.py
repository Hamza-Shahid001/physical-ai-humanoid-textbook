from fastapi import FastAPI
from app.api import chat, ingest, selection

app = FastAPI(
    title="Physical AI Book RAG API",
    version="1.0.0"
)

app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(ingest.router, prefix="/ingest", tags=["Ingestion"])
app.include_router(selection.router, prefix="/selection", tags=["Selection"])

@app.get("/health")
def health_check():
    return {"status": "ok"}
