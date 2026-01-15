from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import JobSessionRequest, JobSessionResponse
from app.jd_analyzer import analyze_jd
from app.resume_view_builder import build_view

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/session", response_model=JobSessionResponse)
def create_session(req: JobSessionRequest):
    job = analyze_jd(req.job_description)
    view = build_view(req.master_resume, job)

    return {
        "job": job,
        "impact": {
            "current_match": 60,
            "target_match": view["ats_score"],
            "warnings": []
        },
        "suggestions": {
            "emphasize_skills": view["included_skills"],
            "downplay_skills": view["excluded_skills"],
            "suggested_bullets": {},
            "summary_focus": view["summary_focus"]
        }
    }
