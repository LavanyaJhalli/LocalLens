from flask import Blueprint, request

from ..services.classifier import classify_issue

analysis_bp = Blueprint("analysis", __name__)


@analysis_bp.post("/analyze")
def analyze():
    payload = request.get_json(silent=True) or {}
    title = payload.get("title", "")
    description = payload.get("description", "")
    result = classify_issue(title=title, description=description)
    return result

