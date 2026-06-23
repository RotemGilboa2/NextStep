import firebase_admin
from firebase_admin import credentials, firestore
from google.cloud.firestore_v1 import SERVER_TIMESTAMP


FIREBASE_SERVICE_ACCOUNT_PATH = "firebase-service-account.json"

if not firebase_admin._apps:
    cred = credentials.Certificate(FIREBASE_SERVICE_ACCOUNT_PATH)
    firebase_admin.initialize_app(cred)

db = firestore.client()


def get_default_progress(uid: str, email: str | None = None, display_name: str | None = None):
    return {
        "uid": uid,
        "email": email,
        "display_name": display_name,
        "selected_degree": None,
        "selected_field": None,
        "unlocked_stage": 1,
        "completed_stages": {
            "stage1": False,
            "stage2": False,
            "stage3": False
        },
        "created_at": SERVER_TIMESTAMP,
        "updated_at": SERVER_TIMESTAMP
    }


def init_user_progress(uid: str, email: str | None = None, display_name: str | None = None):
    user_ref = db.collection("users").document(uid)
    user_doc = user_ref.get()

    if user_doc.exists:
        return user_doc.to_dict()

    progress = get_default_progress(uid, email, display_name)
    user_ref.set(progress)

    saved_doc = user_ref.get()
    return saved_doc.to_dict()


def get_user_progress(uid: str):
    user_ref = db.collection("users").document(uid)
    user_doc = user_ref.get()

    if not user_doc.exists:
        return None

    return user_doc.to_dict()


def update_user_profile(uid: str, selected_degree: str | None = None, selected_field: str | None = None):
    user_ref = db.collection("users").document(uid)
    user_doc = user_ref.get()

    if not user_doc.exists:
        init_user_progress(uid)

    update_data = {
        "updated_at": SERVER_TIMESTAMP
    }

    if selected_degree is not None:
        update_data["selected_degree"] = selected_degree

    if selected_field is not None:
        update_data["selected_field"] = selected_field

    user_ref.update(update_data)

    updated_doc = user_ref.get()
    return updated_doc.to_dict()


def complete_stage_for_user(uid: str, stage: int):
    if stage < 1 or stage > 3:
        raise ValueError("Stage must be between 1 and 3")

    user_ref = db.collection("users").document(uid)
    user_doc = user_ref.get()

    if not user_doc.exists:
        init_user_progress(uid)

    next_unlocked_stage = min(stage + 1, 3)

    update_data = {
        f"completed_stages.stage{stage}": True,
        "unlocked_stage": next_unlocked_stage,
        "updated_at": SERVER_TIMESTAMP
    }

    user_ref.update(update_data)

    updated_doc = user_ref.get()
    return updated_doc.to_dict()