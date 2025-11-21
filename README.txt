================================================================================
                    COURSE RECOMMENDER SYSTEM
                    Step-by-Step Execution Guide
================================================================================

PROJECT OVERVIEW:
-----------------
This is an AI-powered Course Recommender System that recommends programming 
courses (Python, Java, C Programming) to students based on their skills and 
interests. It features student authentication, personalized dashboards, and 
real-time analytics tracking.


SYSTEM REQUIREMENTS:
--------------------
1. Python 3.8 or higher
2. Web browser (Chrome, Firefox, Edge, etc.)
3. Internet connection (for initial setup)


PROJECT STRUCTURE:
------------------
Project2/
├── course_recommender/
│   ├── backend/
│   │   ├── main.py              (FastAPI backend server)
│   │   ├── models.py            (Database models)
│   │   ├── schemas.py           (Data validation schemas)
│   │   ├── database.py          (Database configuration)
│   │   ├── students.csv         (Initial student data)
│   │   ├── populate_db.py       (Database population script)
│   │   └── requirements.txt     (Python dependencies)
│   └── frontend/
│       ├── index.html           (Login page)
│       ├── signup.html          (Registration page)
│       ├── home.html            (Landing page with student data)
│       ├── dashboard.html       (Student dashboard)
│       ├── analytics.html       (Analytics & progress tracking)
│       ├── script.js            (Frontend JavaScript logic)
│       └── style.css            (Styling)
└── README.txt                   (This file)


STEP-BY-STEP INSTALLATION & EXECUTION:
=======================================

STEP 1: INSTALL PYTHON DEPENDENCIES
------------------------------------
1. Open Command Prompt or PowerShell
2. Navigate to the backend directory:
   
   cd "C:\Users\Mahendra N\OneDrive\Desktop\Project2\course_recommender\backend"

3. Install required Python packages:
   
   pip install fastapi uvicorn sqlalchemy pandas python-multipart


STEP 2: POPULATE THE DATABASE
------------------------------
1. Make sure you're in the backend directory
2. Run the database population script:
   
   python populate_db.py

3. You should see output like:
   200
   {'message': 'Successfully added 5 students.'}

   This creates the database and adds 5 sample students:
   - Student ID: 101, Name: Rahul Kumar, Password: password123
   - Student ID: 102, Name: Priya Sharma, Password: password123
   - Student ID: 103, Name: Amit Patel, Password: password123
   - Student ID: 104, Name: Sneha Reddy, Password: password123
   - Student ID: 105, Name: Arjun Singh, Password: password123


STEP 3: START THE BACKEND SERVER
---------------------------------
1. In the backend directory, run:
   
   uvicorn main:app --reload --port 8000

2. You should see output like:
   INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)

3. Keep this terminal window open - the server must run continuously
4. The backend API is now accessible at: http://localhost:8000


STEP 4: OPEN THE FRONTEND
--------------------------
1. Open File Explorer
2. Navigate to:
   C:\Users\Mahendra N\OneDrive\Desktop\Project2\course_recommender\frontend

3. Double-click on "home.html" to open it in your default web browser
   OR
   Right-click "home.html" → Open with → Choose your preferred browser


STEP 5: USE THE APPLICATION
----------------------------

A. VIEW STUDENT DATA (Home Page)
   - The home page displays all students with their recommendations
   - You can see the Name, Branch, Year, CGPA, Skills, Interest Area, and 
     Recommended Course for each student

B. LOGIN
   1. Click the "Login" button on the home page
   2. Enter credentials (use any of the sample students):
      Student ID: 102
      Password: password123
   3. Click "Login"

C. DASHBOARD
   - After login, you'll see your personalized dashboard
   - View your profile information
   - See your recommended course
   - Click "Enroll Now" to enroll in the course

D. ANALYTICS PAGE (Auto-opens after enrollment)
   - After clicking "Enroll Now", you'll be redirected to the analytics page
   - The analytics page shows:
     * Real-time timer (top right) - tracks your learning time
     * Code Problems progress (doughnut chart)
     * MCQ Assessment progress (doughnut chart)
     * Time Spent tracking (bar chart)
     * Overall Progress comparison (stacked bar chart)
   
   - The timer runs automatically and updates the server every 10 seconds
   - All your progress is saved in real-time

E. SIGN UP (Create New Account)
   1. From the home page, click "Sign Up"
   2. Fill in all required fields:
      - Student ID (unique number)
      - Name
      - Password
      - Age
      - Branch (e.g., CSE, ECE, IT)
      - Year (1-4)
      - CGPA (0.0-10.0)
      - Skills (comma-separated, e.g., "Python, HTML, CSS")
      - Interest Area (e.g., "Web Development", "AI/ML", "IoT")
   3. Click "Sign Up"
   4. You'll be redirected to your dashboard

F. LOGOUT
   - Click the "Logout" button on any page to return to the login screen


COURSE RECOMMENDATION LOGIC:
-----------------------------
The system recommends courses based on the following criteria:

PYTHON:
- Interest in: Web Development, Data Science, AI/ML
- Skills include: Python

JAVA:
- Interest in: Android Development, Enterprise Applications
- Skills include: Java

C PROGRAMMING:
- Interest in: Embedded Systems, IoT
- Skills include: C (but not C++)


FEATURES:
---------
✓ Student authentication (login/signup)
✓ Personalized course recommendations
✓ Student enrollment system
✓ Real-time analytics dashboard with:
  - Code completion tracking
  - MCQ assessment tracking
  - Learning time tracking with live timer
  - Visual progress charts
✓ Responsive and attractive UI with gradient backgrounds
✓ Automatic data persistence


TROUBLESHOOTING:
----------------

ISSUE: "Module not found" error
SOLUTION: Make sure all dependencies are installed:
          pip install fastapi uvicorn sqlalchemy pandas python-multipart

ISSUE: Backend server won't start
SOLUTION: 
  - Check if port 8000 is already in use
  - Try a different port: uvicorn main:app --reload --port 8001
  - Update API_URL in script.js to match the new port

ISSUE: Login fails with "Student ID not found"
SOLUTION: 
  - Make sure the database is populated (run populate_db.py)
  - Check that the backend server is running
  - Verify you're using correct credentials (password123 for sample students)

ISSUE: Analytics page doesn't show data
SOLUTION:
  - Make sure you're enrolled (click "Enroll Now" on dashboard)
  - Check browser console for errors (F12)
  - Verify backend server is running

ISSUE: Timer doesn't update
SOLUTION:
  - Check browser console for errors
  - Ensure backend server is running
  - Verify internet connection (for Chart.js CDN)


API ENDPOINTS:
--------------
The backend provides the following REST API endpoints:

POST   /login              - Student login
POST   /signup             - Student registration
POST   /enroll/{id}        - Enroll student in course
POST   /update_time        - Update student learning time
POST   /upload_csv/        - Upload student data from CSV
GET    /students/          - Get all students
GET    /students/{id}      - Get specific student data


DATABASE SCHEMA:
----------------
Student Table:
- id (Primary Key)
- student_id (Unique)
- name
- password
- age
- branch
- year
- cgpa
- skills
- interest_area
- recommended_course
- is_enrolled
- code_solved
- total_code_problems (default: 50)
- mcq_solved
- total_mcqs (default: 100)
- hours_spent


STOPPING THE APPLICATION:
--------------------------
1. Close all browser windows/tabs
2. In the terminal running the backend server, press CTRL+C
3. The server will shut down gracefully


ADDITIONAL NOTES:
-----------------
- All student data is stored in SQLite database (students.db)
- Progress is automatically saved every 10 seconds while on analytics page
- The timer continues from where you left off when you log back in
- Charts are rendered using Chart.js library (loaded from CDN)


SUPPORT:
--------
For issues or questions, check:
1. Backend terminal for error messages
2. Browser console (F12) for frontend errors
3. Verify all files are in correct locations
4. Ensure backend server is running before accessing frontend


================================================================================
                        END OF DOCUMENTATION
================================================================================

Last Updated: November 22, 2025
Version: 2.0
