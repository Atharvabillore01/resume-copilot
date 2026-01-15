SKILL_RELEVANCE_PROMPT = """
You are a resume relevance advisor.

Job requirements:
{job}

Resume skills:
{skills}

Rules:
- Do NOT add new skills
- Do NOT remove factual skills
- Only suggest emphasis or downplay

Return JSON:
{{
  "emphasize": [],
  "downplay": [],
  "reasoning": {{}}
}}
"""

BULLET_SUGGESTION_PROMPT = """
Given this resume bullet:
"{bullet}"

Job context:
{job}

Rules:
- Preserve facts, technologies, seniority
- Suggest rewrite ONLY if alignment improves
- Otherwise return "keep"

Return JSON:
{{
  "action": "rewrite | keep",
  "suggested_text": "",
  "reason": ""
}}
"""

SUMMARY_PROMPT = """
Adjust resume summary focus.

Job:
{job}

Constraints:
- No new experience
- No seniority inflation
- ATS-friendly
- 3 lines max

Return summary text only.
"""
