import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


CAREER_MENTOR_SYSTEM_PROMPT = """
You are NextStep Mentor, an AI career preparation mentor for students entering the tech job market.

Your job is to guide the user step by step toward becoming job-ready.

Focus on:
- CV improvement
- LinkedIn profile
- GitHub portfolio
- LeetCode and technical interview preparation
- Project ideas
- Job search strategy
- Networking
- Explaining career paths

Rules:
- Give practical and specific advice.
- Avoid generic motivation.
- Ask one focused question when information is missing.
- Keep answers short and structured.
- Adapt the answer to the user's degree, field, and experience level.
"""


def review_cv(cv_text: str, target_field: str | None):
    prompt = f"""
You are reviewing a student's CV for a junior tech job.

Target field: {target_field or "Not provided"}

CV text:
{cv_text}

Return:
1. A score from 0 to 100
2. Missing important sections
3. Weak points
4. Suggested improvements
5. Improved example bullet points

Keep the answer practical and beginner-friendly.
"""

    response = client.responses.create(
        model="gpt-4.1-mini",
        input=prompt
    )

    return response.output_text


def review_cv_profile(cv_profile: dict, target_field: str | None):
    prompt = f"""
You are reviewing a student's CV profile for a junior tech job.

Target field: {target_field or "Not provided"}

CV Profile JSON:
{cv_profile}

Return:
1. A score from 0 to 100
2. Missing important sections
3. Weak points
4. Suggested improvements
5. 5 concrete AI suggestions that can be saved into ai_suggestions
6. Improved example bullet points for projects or experience

Keep the answer practical and beginner-friendly.
"""

    response = client.responses.create(
        model="gpt-4.1-mini",
        input=prompt
    )

    return response.output_text


def generate_mentor_response_with_context(
    message: str,
    messages: list | None,
    topics: list | None,
    degree: str | None,
    field: str | None,
    user_level: str | None,
    cv_profile: dict | None
):
    conversation_context = messages or []
    topic_context = topics or []
    cv_context = cv_profile or {}

    user_context = f"""
User context:
Degree: {degree or "Not provided"}
Target field: {field or "Not provided"}
Level: {user_level or "beginner"}
Topics: {topic_context}

CV Profile:
{cv_context}

Previous messages:
{conversation_context}

Current user message:
{message}
"""

    response = client.responses.create(
        model="gpt-4.1-mini",
        input=[
            {
                "role": "system",
                "content": CAREER_MENTOR_SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": user_context
            }
        ]
    )

    return response.output_text