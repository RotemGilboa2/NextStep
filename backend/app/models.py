from pydantic import BaseModel
from typing import Optional, List


class CareerFieldsRequest(BaseModel):
    degree: str


class CareerJobsRequest(BaseModel):
    degree: str
    field: str


class StageCompleteRequest(BaseModel):
    uid: str
    stage: int


class CVReviewRequest(BaseModel):
    uid: str
    cv_text: str
    target_field: Optional[str] = None


class UserProgressInitRequest(BaseModel):
    uid: str
    email: Optional[str] = None
    display_name: Optional[str] = None


class UserProfileUpdateRequest(BaseModel):
    uid: str
    selected_degree: Optional[str] = None
    selected_field: Optional[str] = None


class CVReviewProfileRequest(BaseModel):
    uid: str
    user_email: str
    cv_profile: dict
    target_field: Optional[str] = None


class MentorChatRequest(BaseModel):
    uid: str
    user_email: str
    message: str
    conversation_id: Optional[str] = None
    messages: Optional[List[dict]] = []
    topics: Optional[List[str]] = []
    degree: Optional[str] = None
    field: Optional[str] = None
    user_level: Optional[str] = "beginner"
    cv_profile: Optional[dict] = None


class JobOption(BaseModel):
    job_title: str
    description: str
    skills: List[str]
    tools: List[str]
    first_steps: List[str]