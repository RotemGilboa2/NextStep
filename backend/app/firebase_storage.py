import os
import uuid
from typing import Optional

import firebase_admin
from firebase_admin import credentials, storage
from google.cloud.firestore_v1 import SERVER_TIMESTAMP
from dotenv import load_dotenv


load_dotenv()

FIREBASE_SERVICE_ACCOUNT_PATH = "firebase-service-account.json"
FIREBASE_STORAGE_BUCKET = os.getenv("FIREBASE_STORAGE_BUCKET")

if FIREBASE_STORAGE_BUCKET is None:
    raise ValueError("Missing FIREBASE_STORAGE_BUCKET in .env file")

if not firebase_admin._apps:
    cred = credentials.Certificate(FIREBASE_SERVICE_ACCOUNT_PATH)
    firebase_admin.initialize_app(cred, {
        "storageBucket": FIREBASE_STORAGE_BUCKET
    })

bucket = storage.bucket()


ALLOWED_PROFILE_IMAGE_TYPES = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp"
}

ALLOWED_CV_TYPES = {
    "application/pdf": ".pdf",
    "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx"
}


def validate_file_type(content_type: str, allowed_types: dict):
    if content_type not in allowed_types:
        allowed = ", ".join(allowed_types.keys())
        raise ValueError(f"Invalid file type. Allowed types: {allowed}")

    return allowed_types[content_type]


def upload_file_to_storage(
    uid: str,
    file_bytes: bytes,
    original_filename: str,
    content_type: str,
    folder_name: str,
    allowed_types: dict
):
    extension = validate_file_type(content_type, allowed_types)

    unique_file_name = f"{uuid.uuid4()}{extension}"

    storage_path = f"users/{uid}/{folder_name}/{unique_file_name}"

    blob = bucket.blob(storage_path)
    blob.upload_from_string(
        file_bytes,
        content_type=content_type
    )

    # This makes the file publicly readable by URL.
    # For a hackathon MVP this is simple.
    # For production, replace this with signed URLs.
    blob.make_public()

    return {
        "original_filename": original_filename,
        "storage_path": storage_path,
        "content_type": content_type,
        "public_url": blob.public_url,
        "uploaded_at": SERVER_TIMESTAMP
    }


def upload_profile_picture(
    uid: str,
    file_bytes: bytes,
    original_filename: str,
    content_type: str
):
    return upload_file_to_storage(
        uid=uid,
        file_bytes=file_bytes,
        original_filename=original_filename,
        content_type=content_type,
        folder_name="profile_pictures",
        allowed_types=ALLOWED_PROFILE_IMAGE_TYPES
    )


def upload_cv_file(
    uid: str,
    file_bytes: bytes,
    original_filename: str,
    content_type: str
):
    return upload_file_to_storage(
        uid=uid,
        file_bytes=file_bytes,
        original_filename=original_filename,
        content_type=content_type,
        folder_name="cv_files",
        allowed_types=ALLOWED_CV_TYPES
    )