def analyze_jd(jd: str):
    jd = jd.lower()
    must = []
    if "python" in jd: must.append("python")
    if "llm" in jd: must.append("llms")
    if "api" in jd: must.append("apis")

    return {
        "title": "Detected Role",
        "seniority": "mid",
        "must_have": must,
        "nice_to_have": [],
        "signals": ["production"]
    }
