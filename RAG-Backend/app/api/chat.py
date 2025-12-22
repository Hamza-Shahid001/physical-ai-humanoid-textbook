from fastapi import APIRouter
from pydantic import BaseModel
from app.rag.retriever import retrieve_context
from app.rag.generator import generate_answer

router = APIRouter()

class ChatRequest(BaseModel):
    query: str
    top_k: int = 5

@router.post("/")
def chat(request: ChatRequest):
    context = retrieve_context(request.query, request.top_k)
    answer = generate_answer(
        query=request.query,
        context=context
    )
    return {
        "query": request.query,
        "answer": answer,
        "sources": context
    }
