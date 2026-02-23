import json
import re
from typing import Any

from openai import OpenAI

from app.models.resume import Resume
from app.schemas.tailor import TailorResponse

def tailor_resume(
    resume: Resume,
    job_description: str,
    *,
    tone: str | None = None,
    focus_keywords: list[str] | None = None,
    openai_api_key: str | None = None,
) -> TailorResponse:
    """
    Generate a tailored Resume (canonical schema) from the base resume and job description.
    """
    if openai_api_key:
        try:
            return _tailor_with_openai(
                resume,
                job_description,
                api_key=openai_api_key,
                tone=tone,
                focus_keywords=focus_keywords or [],
            )
        except Exception as e:
            print("Error tailoring resume with OpenAI")
            print(e)
    return _tailor_stub(resume, job_description)

def _tailor_stub(resume: Resume, job_description: str) -> TailorResponse:
    """Stub when no LLM is configured: return base resume with a placeholder summary."""
    tailored = resume.model_copy(deep=True)
    tailored.summary = "[Tailored summary will appear here when OpenAI API key is set.]"
    return TailorResponse(tailored_resume=tailored)

_SYSTEM_PROMPT = """You are an expert resume editor.

Return JSON ONLY (no markdown, no code fences, no explanations).

Rules:
- Do NOT invent or remove facts.
- Do NOT change: ids, organization, location, position, startDate, endDate, current.
- Do NOT change: header, education, certifications.
- Do NOT change: project name, githubLink, websiteLink.
- Do NOT change skill category text or add/remove skills; you may only reorder categories/items.
- You MAY rewrite summary and highlights (experience + projects) for clarity/impact/keyword alignment.
- You MAY reorder: experience items, projects, highlights, and skills ordering.
"""


def _strip_json_fences(text: str) -> str:
    t = (text or "").strip()
    t = re.sub(r"^\s*```(?:json)?\s*", "", t, flags=re.IGNORECASE)
    t = re.sub(r"\s*```\s*$", "", t)
    return t.strip()


def _resume_json_schema() -> dict[str, Any]:
    # Keep this intentionally aligned with `app.models.resume.Resume`.
    return {
        "name": "tailored_resume",
        "strict": True,
        "schema": {
            "type": "object",
            "additionalProperties": False,
            "required": ["version", "header", "summary", "experience", "education", "certifications", "projects", "skills"],
            "properties": {
                "version": {"type": "string"},
                "header": {
                    "type": "object",
                    "additionalProperties": False,
                    "required": ["name", "email", "phone", "website", "linkedin", "github", "location", "relocation"],
                    "properties": {
                        "name": {"type": "string"},
                        "email": {"type": "string"},
                        "phone": {"type": "string"},
                        "website": {"type": "string"},
                        "linkedin": {"type": "string"},
                        "github": {"type": "string"},
                        "location": {"type": "string"},
                        "relocation": {"type": "string"},
                    },
                },
                "summary": {"type": "string"},
                "experience": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "additionalProperties": False,
                        "required": [
                            "id",
                            "organization",
                            "location",
                            "position",
                            "startDate",
                            "endDate",
                            "current",
                            "highlights",
                        ],
                        "properties": {
                            "id": {"type": "integer"},
                            "organization": {"type": "string"},
                            "location": {"type": "string"},
                            "position": {"type": "string"},
                            "startDate": {"type": "string"},
                            "endDate": {"type": "string"},
                            "current": {"type": "boolean"},
                            "highlights": {"type": "array", "items": {"type": "string"}},
                        },
                    },
                },
                "education": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "additionalProperties": False,
                        "required": ["school", "degree", "startDate", "endDate", "location"],
                        "properties": {
                            "school": {"type": "string"},
                            "degree": {"type": "string"},
                            "startDate": {"type": "string"},
                            "endDate": {"type": "string"},
                            "location": {"type": "string"},
                        },
                    },
                },
                "certifications": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "additionalProperties": False,
                        "required": ["title", "date"],
                        "properties": {"title": {"type": "string"}, "date": {"type": "string"}},
                    },
                },
                "projects": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "additionalProperties": False,
                        "required": ["name", "highlights", "githubLink", "websiteLink"],
                        "properties": {
                            "name": {"type": "string"},
                            "highlights": {"type": "array", "items": {"type": "string"}},
                            "githubLink": {"type": "string"},
                            "websiteLink": {"type": "string"},
                        },
                    },
                },
                "skills": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "additionalProperties": False,
                        "required": ["category", "items"],
                        "properties": {
                            "category": {"type": "string"},
                            "items": {"type": "array", "items": {"type": "string"}},
                        },
                    },
                },
            },
        },
    }

def _tailor_with_openai(
    resume: Resume,
    job_description: str,
    *,
    api_key: str,
    db: Session,
    tone: str | None = None,
    focus_keywords: list[str] | None = None,
) -> TailorResponse:
    """Call OpenAI and return a tailored resume (same canonical schema)."""
    client = OpenAI(api_key=api_key)

    base_resume = resume.model_dump()
    user_payload: dict[str, Any] = {
        "job_description": job_description,
        "resume": base_resume,
    }
    if tone:
        user_payload["tone"] = tone
    if focus_keywords:
        user_payload["focus_keywords"] = focus_keywords

    messages = [
        {"role": "system", "content": _SYSTEM_PROMPT},
        {"role": "user", "content": json.dumps(user_payload, ensure_ascii=False)},
    ]

    # Prefer strict JSON Schema when supported; fall back to plain JSON object otherwise.
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
            temperature=0.2,
            max_tokens=4096,
            response_format={"type": "json_schema", "json_schema": _resume_json_schema()},
        )
    except Exception:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
            temperature=0.2,
            max_tokens=4096,
            response_format={"type": "json_object"},
        )

    content = _strip_json_fences((response.choices[0].message.content or "").strip())

    try:
        data = json.loads(content)
    except Exception as e:
        tailored = resume.model_copy(deep=True)
        tailored.summary = f"[Could not parse OpenAI JSON: {e}]"
        return TailorResponse(tailored_resume=tailored)

    # Validate shape (avoid silent defaults masking missing fields).
    required_top = {"version", "header", "summary", "experience", "education", "certifications", "projects", "skills"}
    if not isinstance(data, dict) or not required_top.issubset(data.keys()):
        tailored = resume.model_copy(deep=True)
        tailored.summary = "[OpenAI response missing required resume fields; using base resume.]"
        return TailorResponse(tailored_resume=tailored)

    # Merge safely: preserve non-editable facts from the base resume, while allowing reordering.
    base_by_exp_id = {e.id: e for e in resume.experience}
    base_by_project_name = {p.name: p for p in resume.projects}

    merged = resume.model_copy(deep=True)
    merged.summary = str(data.get("summary") or "").strip() or resume.summary

    # Experience: keep output order; overwrite immutable fields from base by id.
    merged_experience = []
    for item in (data.get("experience") or []):
        if not isinstance(item, dict):
            continue
        exp_id = item.get("id")
        if exp_id not in base_by_exp_id:
            continue
        base = base_by_exp_id[exp_id]
        highlights = item.get("highlights")
        merged_experience.append(
            base.model_copy(
                update={
                    "highlights": highlights if isinstance(highlights, list) else base.highlights,
                }
            )
        )
    if len(merged_experience) == len(resume.experience):
        merged.experience = merged_experience

    # Projects: keep output order; overwrite immutable fields from base by name.
    merged_projects = []
    for item in (data.get("projects") or []):
        if not isinstance(item, dict):
            continue
        name = item.get("name")
        if not isinstance(name, str) or name not in base_by_project_name:
            continue
        base = base_by_project_name[name]
        highlights = item.get("highlights")
        merged_projects.append(
            base.model_copy(
                update={
                    "highlights": highlights if isinstance(highlights, list) else base.highlights,
                }
            )
        )
    if len(merged_projects) == len(resume.projects):
        merged.projects = merged_projects

    # Skills: only accept if it contains exactly the same categories and items (reordered ok).
    base_skill_map = {s.category: list(s.items) for s in resume.skills}
    out_skills = data.get("skills") or []
    if isinstance(out_skills, list):
        ok = True
        normalized_out: list[dict[str, Any]] = []
        if {s.get("category") for s in out_skills if isinstance(s, dict)} != set(base_skill_map.keys()):
            ok = False
        if ok:
            for s in out_skills:
                if not isinstance(s, dict):
                    ok = False
                    break
                cat = s.get("category")
                items = s.get("items")
                if cat not in base_skill_map or not isinstance(items, list):
                    ok = False
                    break
                if sorted([str(x) for x in items]) != sorted([str(x) for x in base_skill_map[cat]]):
                    ok = False
                    break
                normalized_out.append({"category": cat, "items": [str(x) for x in items]})
        if ok:
            merged.skills = normalized_out  # pydantic will coerce into SkillGroup

    # Finally validate into Resume (ensures correct types) and return.
    try:
        merged_validated = Resume.model_validate(merged.model_dump())
    except Exception:
        merged_validated = merged

    return TailorResponse(tailored_resume=merged_validated)