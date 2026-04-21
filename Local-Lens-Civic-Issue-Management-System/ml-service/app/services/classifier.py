def classify_issue(title: str, description: str):
    text = f"{title} {description}".lower()

    if any(keyword in text for keyword in ["pothole", "road", "street"]):
        return {"category": "Roads", "severity": "High", "confidence": 0.79}
    if any(keyword in text for keyword in ["garbage", "waste", "sanitation"]):
        return {"category": "Sanitation", "severity": "Medium", "confidence": 0.74}
    if any(keyword in text for keyword in ["light", "electric", "pole"]):
        return {"category": "Utilities", "severity": "Medium", "confidence": 0.68}

    return {"category": "General", "severity": "Medium", "confidence": 0.55}

