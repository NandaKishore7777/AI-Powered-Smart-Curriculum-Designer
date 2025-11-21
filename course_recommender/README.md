# Student Course Recommender

This project is a web application that recommends courses (Python, Java, C Programming) to students based on their skills and interest areas.

## Tech Stack
- **Backend**: Python, FastAPI, SQLAlchemy, SQLite
- **Frontend**: HTML, CSS, JavaScript, Chart.js

## Setup & Run

### 1. Backend
Navigate to the `backend` directory and install dependencies:
```bash
cd backend
pip install fastapi uvicorn sqlalchemy pandas python-multipart requests
```

Start the server:
```bash
uvicorn main:app --reload
```
The API will be available at `http://localhost:8000`.

### 2. Frontend
Open `frontend/home.html` in your browser.

## Features
- **Landing Page**: 
    - Explains the system and shows course recommendation logic.
    - **Live Student Data**: Displays a table of current students and their recommendations.
- **Secure Auth**:
    - **Login**: Requires Student ID and Password.
    - **Signup**: Register with details and set a password.
- **Personalized Dashboard**:
    - View your profile details.
    - See your **AI-generated Course Recommendation**.
    - **Enroll** in the recommended course.
- **Real-time Progress Tracking**:
    - **Code Completion**: Visualized with a doughnut chart.
    - **MCQ Results**: Visualized with a bar chart comparing against average.
    - **Time Tracking**: Real-time timer that tracks hours spent on the dashboard and updates a bar chart.
- **Data Persistence**: Data is stored in a SQLite database (`students.db`).

## API Endpoints
- `POST /login`: Authenticate student (requires password).
- `POST /signup`: Register new student (requires password).
- `POST /enroll/{student_id}`: Enroll a student in their recommended course.
- `POST /update_time`: Update the time spent for a student.
- `GET /students/{student_id}`: Get student details.
- `GET /students/`: Get list of all students.
