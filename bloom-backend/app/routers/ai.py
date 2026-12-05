"""AI guide endpoint wired to the shared Bloom AI package and knowledge base."""

from fastapi import APIRouter

from ai.chat import chat as run_bloom_ai
from app.schemas import AIChatRequest, AIChatResponse
from app.store import store

router = APIRouter(prefix="/ai", tags=["AI Guide"])

LIMITS_NOTICE = (
    "This guide is an AI, not a doctor, lawyer, or human adviser. "
    "Do not enter names, phone numbers, addresses, or identifying details. "
    "This chat is not an evidence vault."
)


@router.post("/chat", response_model=AIChatResponse)
async def chat_with_guide(payload: AIChatRequest) -> AIChatResponse:
    try:
        services = store.list_services(category=None, available=None)
    except Exception:
        services = []

    result = run_bloom_ai(
        message=payload.message,
        lang=payload.language,
        services=services,
        history=payload.history,
    )
    return AIChatResponse(
        reply=result.get("reply", "I can't answer right now. Please try again."),
        language=payload.language,
        limits_notice=LIMITS_NOTICE,
        source="gemini" if result.get("model_used") else "fallback",
        show_emergency=bool(result.get("show_emergency")),
    )
