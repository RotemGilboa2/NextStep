from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.data import CAREER_DATA
from app.models import (
    CareerFieldsRequest,
    CareerJobsRequest,
    StageCompleteRequest,
    CVReviewRequest,
    UserProgressInitRequest,
    UserProfileUpdateRequest,
    CVReviewProfileRequest,
    MentorChatRequest
)
from app.chatbot import (
    review_cv,
    review_cv_profile,
    generate_mentor_response_with_context
)
from app.firestore_service import (
    init_user_progress,
    get_user_progress,
    update_user_profile,
    complete_stage_for_user
)

app = FastAPI(
    title="NextStep Backend",
    description="Backend API for the NextStep hackathon project",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health_check():
    return {
        "status": "ok",
        "message": "NextStep backend is running"
    }


@app.post("/users/progress/init")
def init_progress(request: UserProgressInitRequest):
    progress = init_user_progress(
        uid=request.uid,
        email=request.email,
        display_name=request.display_name
    )

    return {
        "message": "User progress initialized",
        "progress": progress
    }


@app.get("/users/{uid}/progress")
def read_progress(uid: str):
    progress = get_user_progress(uid)

    if progress is None:
        progress = init_user_progress(uid)

    return {
        "progress": progress
    }


@app.post("/users/progress/update-profile")
def update_profile(request: UserProfileUpdateRequest):
    progress = update_user_profile(
        uid=request.uid,
        selected_degree=request.selected_degree,
        selected_field=request.selected_field
    )

    return {
        "message": "User profile updated",
        "progress": progress
    }


@app.get("/career/degrees")
def get_degrees():
    return {
        "degrees": list(CAREER_DATA.keys())
    }


@app.post("/career/fields")
def get_fields(request: CareerFieldsRequest):
    degree = request.degree

    if degree not in CAREER_DATA:
        raise HTTPException(status_code=404, detail="Degree not found")

    return {
        "degree": degree,
        "fields": list(CAREER_DATA[degree].keys())
    }


@app.post("/career/jobs")
def get_jobs(request: CareerJobsRequest):
    degree = request.degree
    field = request.field

    if degree not in CAREER_DATA:
        raise HTTPException(status_code=404, detail="Degree not found")

    if field not in CAREER_DATA[degree]:
        raise HTTPException(status_code=404, detail="Field not found")

    return {
        "degree": degree,
        "field": field,
        "jobs": CAREER_DATA[degree][field]
    }


@app.post("/stage/complete")
def complete_stage(request: StageCompleteRequest):
    try:
        progress = complete_stage_for_user(
            uid=request.uid,
            stage=request.stage
        )

        return {
            "uid": request.uid,
            "completed_stage": request.stage,
            "progress": progress,
            "message": f"Stage {request.stage} completed successfully"
        }

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))


@app.post("/mentor/chat")
def mentor_chat_with_base44_context(request: MentorChatRequest):
    answer = generate_mentor_response_with_context(
        message=request.message,
        messages=request.messages,
        topics=request.topics,
        degree=request.degree,
        field=request.field,
        user_level=request.user_level,
        cv_profile=request.cv_profile
    )

    return {
        "uid": request.uid,
        "user_email": request.user_email,
        "conversation_id": request.conversation_id,
        "answer": answer,
        "message": "Mentor response generated successfully"
    }


@app.post("/cv/review-profile")
def cv_review_profile(request: CVReviewProfileRequest):
    feedback = review_cv_profile(
        cv_profile=request.cv_profile,
        target_field=request.target_field
    )

    return {
        "uid": request.uid,
        "user_email": request.user_email,
        "feedback": feedback,
        "message": "CV profile reviewed successfully"
    }


@app.post("/cv/review")
def cv_review(request: CVReviewRequest):
    feedback = review_cv(
        cv_text=request.cv_text,
        target_field=request.target_field
    )

    return {
        "uid": request.uid,
        "feedback": feedback
    }