from typing import List, Dict
from pydantic import BaseModel

class Skill(BaseModel):
    level: str
    domains: List[str]

class Bullet(BaseModel):
    id: str
    text: str
    tags: List[str]

class Experience(BaseModel):
    company: str
    role: str
    years: str
    bullets: List[Bullet]

class MasterResume(BaseModel):
    profile: Dict
    skills: Dict[str, Skill]
    experience: List[Experience]

class JobContext(BaseModel):
    title: str
    seniority: str
    must_have: List[str]
    nice_to_have: List[str]
    signals: List[str]

class ResumeView(BaseModel):
    included_skills: List[str]
    excluded_skills: List[str]
    included_bullets: List[str]
    summary_focus: str
    ats_score: int
