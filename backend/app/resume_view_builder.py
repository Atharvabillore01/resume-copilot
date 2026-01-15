def build_view(master_resume, job):
    included_skills = [
        s for s in master_resume["skills"]
        if s in job["must_have"]
    ]

    excluded_skills = [
        s for s in master_resume["skills"]
        if s not in included_skills
    ]

    return {
        "included_skills": included_skills,
        "excluded_skills": excluded_skills,
        "included_bullets": [],
        "summary_focus": "job-aligned",
        "ats_score": 80
    }
