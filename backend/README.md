# Backend — NextStep

Python FastAPI service that handles AI features and user progress for NextStep.

For full project documentation, see the [root README](../README.md).

---

## Setup

```bash
# Create and activate a virtual environment
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS / Linux

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env — see Environment variables below

# Place Firebase credentials (see Firebase credentials below)

# Start the server
uvicorn app.main:app --reload --port 8000
```

---

## Environment variables

Copy `.env.example` to `.env` and fill in the values:

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | OpenAI API key |
| `FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket name (e.g. `project-id.firebasestorage.app`) |

---

## Firebase credentials

The backend uses a Firebase service account key to access Firestore and Firebase Storage.

Place the key file at `backend/firebase-service-account.json`. This path is hardcoded in `app/firestore_service.py` and `app/firebase_storage.py`. The file is gitignored and must never be committed.

To obtain the key: Firebase Console → Project Settings → Service accounts → **Generate new private key**.

---

## API documentation

When the server is running:

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

---

## Development note

Do not use real Firebase credentials or a real OpenAI API key when running tests or validating imports. The `app.data`, `app.models`, and `app.chatbot` modules can be imported safely without Firebase credentials. Importing `app.main`, `app.firestore_service`, or `app.firebase_storage` initialises Firebase Admin and requires `firebase-service-account.json` to be present.