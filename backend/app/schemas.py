from typing import List, Dict, Optional
from pydantic import BaseModel, Field


# -----------------------------
# Resume Input / Setup
# -----------------------------

class ResumeUploadRequest(BaseModel):
    """
    Used when user uploads or pastes a resume
    """
    resume_text: str = Field(..., description="Raw resume text or LaTeX")
    source: str = Field(
        default="paste",
        description="paste | pdf | latex"
    )


class ResumeUploadResponse(BaseModel):
    """
    Parsed master resume after validation
    """
    master_resume: Dict
    warnings: List[str] = []


# -----------------------------
# Job Session
# -----------------------------

class JobSessionRequest(BaseModel):
    """
    Sent from frontend when a job is selected
    """
    job_description: str = Field(..., min_length=50)
    master_resume: Dict = Field(
        ..., description="Canonical master resume"
    )
    source: Optional[str] = Field(
        default="manual",
        description="linkedin | naukri | career_page | manual"
    )


# -----------------------------
# Job Understanding
# -----------------------------

class JobUnderstanding(BaseModel):
    title: str
    seniority: str
    must_have: List[str]
    nice_to_have: List[str]
    signals: List[str]


# -----------------------------
# Resume Suggestions
# -----------------------------

class SkillSuggestion(BaseModel):
    emphasize: List[str]
    downplay: List[str]
    reasoning: Dict[str, str]


class BulletSuggestion(BaseModel):
    bullet_id: str
    action: str  # "keep" | "rewrite"
    suggested_text: Optional[str]
    reason: str


class SummarySuggestion(BaseModel):
    suggested_summary: str


# -----------------------------
# Resume View (Job-Specific)
# -----------------------------

class ResumeView(BaseModel):
    included_skills: List[str]
    excluded_skills: List[str]
    included_bullets: List[str]
    summary_focus: str
    ats_score: int = Field(..., ge=0, le=100)


# -----------------------------
# Full Job Session Response
# -----------------------------

class JobSessionResponse(BaseModel):
    job: JobUnderstanding
    resume_view: ResumeView

    skill_suggestions: SkillSuggestion
    bullet_suggestions: List[BulletSuggestion]
    summary_suggestion: SummarySuggestion
