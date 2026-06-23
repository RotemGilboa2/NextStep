<h1 align="center">🚀 NextStep</h1>

<p align="center">
  <b>Your personal path from student to career.</b>
</p>

<p align="center">
  A gamified career-readiness platform that helps students discover suitable career paths, receive personalised AI guidance, and build a professional CV.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-blue?logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/FastAPI-Python-green?logo=fastapi" alt="FastAPI"/>
  <img src="https://img.shields.io/badge/Firebase-Firestore-orange?logo=firebase" alt="Firebase"/>
  <img src="https://img.shields.io/badge/Status-Hackathon%20MVP-yellow" alt="Hackathon MVP"/>
</p>

> Built as a hackathon MVP.

---

## 📌 Overview

Many students entering the tech job market do not know which career path fits them, how to prepare for it, or how to present themselves to employers.

NextStep provides a structured and personalised journey from uncertainty to action by helping students discover career paths, receive AI-powered guidance, and build a professional CV.

---

## 📱 Screenshots

<table align="center" border="0" cellspacing="0" cellpadding="0">
  <tr>
    <td align="center" valign="bottom" style="border: none;">
      <br><br><br>
      <img src="assets/screenshots/1.jpeg" width="210" alt="Career roadmap screen"/>
    </td>
    <td align="center" valign="top" style="border: none;">
      <img src="assets/screenshots/2.jpeg" width="240" alt="NextStep login screen"/>
    </td>
    <td align="center" valign="bottom" style="border: none;">
      <br><br><br>
      <img src="assets/screenshots/3.jpeg" width="210" alt="Career discovery screen"/>
    </td>
  </tr>
</table>

---

## 🗺️ User Journey

| Stage | Screen           | What the user does                                                              |
| ----- | ---------------- | ------------------------------------------------------------------------------- |
| 1     | Career Discovery | Select a degree and specialisation, then explore matching job titles and skills |
| 2     | Career Mentor    | Chat with an AI mentor for personalised career advice                           |
| 3     | CV Builder       | Build a CV with AI-powered review and suggestions                               |

Progress unlocks incrementally and is tracked per user in Firebase Firestore.

---

## ✨ Features

* 🗺️ Interactive career roadmap with animated progress tracking
* 🤖 Personalised AI career mentor
* 📄 CV builder with live preview and AI feedback
* 📅 Job application tracker, calendar, and contact management
* 📊 Admin dashboard with usage insights
* 📱 Mobile-responsive interface with bottom navigation

---

## 🛠️ Tech Stack

### Frontend

| Technology               | Purpose                                                                     |
| ------------------------ | --------------------------------------------------------------------------- |
| React 18 + Vite 6        | UI framework and build tool                                                 |
| Base44 SDK               | Managed entity backend for CV profiles, conversations, and job applications |
| Tailwind CSS + Shadcn UI | Styling and reusable UI components                                          |
| React Router 6           | Client-side routing                                                         |
| TanStack Query 5         | Server-state management                                                     |
| Framer Motion            | Animations                                                                  |

### Backend

| Technology          | Purpose                              |
| ------------------- | ------------------------------------ |
| Python + FastAPI    | API framework                        |
| OpenAI gpt-4.1-mini | AI mentor chat and CV review         |
| Firebase Firestore  | User progress storage                |
| Firebase Storage    | Profile pictures and CV file uploads |
| Firebase Admin SDK  | Server-side Firebase access          |

---

## 🧩 Architecture

```mermaid
graph LR
    User([User])
    FE["React / Vite Frontend\n(Base44 app)"]
    B44["Base44\nManaged Backend"]
    API["FastAPI\nBackend"]
    FS[("Firestore")]
    FSt[("Firebase Storage")]
    OAI["OpenAI\ngpt-4.1-mini"]

    User --> FE
    FE -->|"Entities via SDK"| B44
    FE -->|"AI and career calls"| API
    API --> FS
    API --> FSt
    API --> OAI
```

NextStep uses two backend layers:

* **Base44 managed backend** — handles authentication and stores application entities such as CV profiles, conversations, and job applications through the Base44 SDK.
* **Custom FastAPI backend** — handles AI features, career-related API calls, CV review, and user progress tracking through Firebase.

---

## 📁 Repository Structure

```text
NextStep/
├── frontend/                   React / Vite frontend
│   ├── base44/                 Base44 configuration and entity schemas
│   ├── src/
│   │   ├── api/                Base44 SDK client
│   │   ├── backend/            FastAPI integration
│   │   ├── components/         Reusable UI components
│   │   ├── lib/                Auth context, utilities, and career data
│   │   └── pages/              Application pages
│   │       └── dev/            Development-only pages
│   ├── .env.example
│   └── README.md
├── backend/                    Python FastAPI backend
│   ├── app/
│   │   ├── main.py             Route definitions
│   │   ├── models.py           Pydantic request and response models
│   │   ├── data.py             Career data definitions
│   │   ├── chatbot.py          OpenAI integration
│   │   ├── firestore_service.py
│   │   └── firebase_storage.py
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
├── assets/
│   └── screenshots/
├── .gitignore
├── CLAUDE.md
└── README.md
```

---

## ⚙️ Setup

Detailed setup instructions are available in the component README files:

* [Frontend setup](frontend/README.md)
* [Backend setup](backend/README.md)

### Prerequisites

* Node.js 18+
* Python 3.11+
* A Base44 account with access to the NextStep project
* A Firebase project with Firestore and Firebase Storage enabled
* A Firebase service account key
* An OpenAI API key

---

## 🔑 Environment Variables

### Frontend

Create `frontend/.env.local` from `frontend/.env.example`.

| Variable                   | Required | Description                 |
| -------------------------- | -------- | --------------------------- |
| `VITE_BASE44_APP_ID`       | Yes      | Base44 application ID       |
| `VITE_BASE44_APP_BASE_URL` | Yes      | Base44 application base URL |
| `VITE_API_BASE_URL`        | Yes      | URL of the FastAPI backend  |

### Backend

Create `backend/.env` from `backend/.env.example`.

| Variable                  | Required | Description                  |
| ------------------------- | -------- | ---------------------------- |
| `OPENAI_API_KEY`          | Yes      | OpenAI API key               |
| `FIREBASE_STORAGE_BUCKET` | Yes      | Firebase Storage bucket name |

---

## 🔥 Firebase Credentials

The FastAPI backend authenticates with Firebase using a service account key file.

1. Open the [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to **Project Settings**
4. Open the **Service accounts** tab
5. Click **Generate new private key**
6. Save the downloaded file as:

```text
backend/firebase-service-account.json
```

This file is listed in `.gitignore` and must never be committed.

---

## 🔗 Connecting Frontend to Backend

Set `VITE_API_BASE_URL` in `frontend/.env.local` to the address where the backend is running:

```env
VITE_API_BASE_URL=http://localhost:8000
```

### Temporary remote access with LocalTunnel

To allow the Base44-hosted frontend to reach a locally running backend:

```bash
npx localtunnel --port 8000
```

LocalTunnel returns a temporary URL such as:

```text
https://some-words.loca.lt
```

Set that URL as `VITE_API_BASE_URL`.

The URL changes whenever LocalTunnel restarts and is not suitable for production.

---

## 🔌 API Overview

Interactive API documentation is available while the backend is running:

* Swagger UI: `http://localhost:8000/docs`
* ReDoc: `http://localhost:8000/redoc`

| Method | Endpoint                         | Description                            |
| ------ | -------------------------------- | -------------------------------------- |
| GET    | `/`                              | Health check                           |
| GET    | `/career/degrees`                | List available degrees                 |
| POST   | `/career/fields`                 | Get fields for a selected degree       |
| POST   | `/career/jobs`                   | Get job options for a degree and field |
| POST   | `/users/progress/init`           | Initialise user progress               |
| GET    | `/users/{uid}/progress`          | Retrieve user progress                 |
| POST   | `/users/progress/update-profile` | Update degree and field selections     |
| POST   | `/stage/complete`                | Complete a stage and unlock the next   |
| POST   | `/mentor/chat`                   | Generate an AI mentor response         |
| POST   | `/cv/review-profile`             | Review a structured CV profile         |
| POST   | `/cv/review`                     | Review raw CV text                     |

---

## 🚀 Future Improvements

* [ ] Deploy the backend to a permanent cloud environment
* [ ] Expand available career paths, fields, and job recommendations
* [ ] Add more advanced CV analysis and feedback
* [ ] Develop a proprietary chatbot model to reduce reliance on external AI providers
* [ ] Add automated frontend and backend tests
* [ ] Introduce structured logging and error monitoring

---

## 👥 Contributors

<table align="center">
  <tr>
    <td align="center">
      <a href="https://github.com/Almog2">
        <img src="https://github.com/Almog2.png?size=100" width="100px;" alt="Almog Dinur"/>
        <br />
        <sub><b>Almog Dinur</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Maayan-Shani">
        <img src="https://github.com/Maayan-Shani.png?size=100" width="100px;" alt="Maayan Shani"/>
        <br />
        <sub><b>Maayan Shani</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Oranta36">
        <img src="https://github.com/Oranta36.png?size=100" width="100px;" alt="Oranta36"/>
        <br />
        <sub><b>Oranta36</b></sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/RotemGilboa2">
        <img src="https://github.com/RotemGilboa2.png?size=100" width="100px;" alt="Rotem Gilboa"/>
        <br />
        <sub><b>Rotem Gilboa</b></sub>
      </a>
    </td>
  </tr>
</table>
