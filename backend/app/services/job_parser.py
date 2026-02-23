"""
Infer job title and company name from job description text.
"""

import re
from dataclasses import dataclass


@dataclass
class JobExtraction:
    job_title: str
    company_name: str
    confidence: float


def extract_job_info(job_description: str) -> JobExtraction:
    """
    Attempt to infer job_title and company_name from description.
    Returns fallbacks "Untitled role" and "Unknown company" when confidence is low.
    """
    text = job_description.strip()
    title = "Untitled role"
    company = "Unknown company"
    confidence = 0.0

    # Common patterns: "Job Title at Company" or "Company - Job Title" or first line = title
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    if lines:
        first = lines[0]
        # "Senior Engineer at Acme Inc"
        at_match = re.search(r"^(.+?)\s+at\s+(.+)$", first, re.IGNORECASE)
        if at_match:
            title = at_match.group(1).strip()
            company = at_match.group(2).strip()
            confidence = 0.8
        else:
            # Use first line as possible title if it's short
            if len(first) < 80 and not first.endswith("."):
                title = first
                confidence = 0.4
            if len(lines) > 1 and len(lines[1]) < 80:
                company = lines[1]
                confidence = min(0.9, confidence + 0.3)

    return JobExtraction(job_title=title, company_name=company, confidence=confidence)
