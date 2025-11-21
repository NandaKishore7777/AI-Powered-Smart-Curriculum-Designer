from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.orm import Session
from typing import List
import pandas as pd
import io
import models, schemas, database
from fastapi.middleware.cors import CORSMiddleware
import random

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

def determine_course(interest_area: str, skills: str) -> str:
    interest_area = interest_area.lower()
    skills = skills.lower()
    
    if "web development" in interest_area or "data science" in interest_area or "ai/ml" in interest_area:
        return "Python"
    elif "embedded systems" in interest_area or "iot" in interest_area:
        return "C Programming"
    elif "java" in skills or "android" in interest_area:
        return "Java"
    elif "python" in skills:
        return "Python"
    elif "c" in skills and "c++" not in skills:
        return "C Programming"
    else:
        return "Python"

@app.post("/upload_csv/")
async def upload_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    contents = await file.read()
    df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
    
    students_added = 0
    for index, row in df.iterrows():
        existing_student = db.query(models.Student).filter(models.Student.student_id == row['student_id']).first()
        if existing_student:
            continue
            
        student = models.Student(
            student_id=row['student_id'],
            name=row['name'],
            password="password123",
            age=row['age'],
            branch=row['branch'],
            year=row['year'],
            cgpa=row['cgpa'],
            skills=row['skills'],
            interest_area=row['interest_area'],
            recommended_course=determine_course(row['interest_area'], row['skills']),
            code_solved=random.randint(5, 25),
            mcq_solved=random.randint(10, 50)
        )
        db.add(student)
        students_added += 1
    
    db.commit()
    return {"message": f"Successfully added {students_added} students."}

@app.post("/login", response_model=schemas.Student)
def login(login_data: schemas.StudentLogin, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.student_id == login_data.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student ID not found. Please sign up.")
    
    if student.password != login_data.password:
        raise HTTPException(status_code=401, detail="Incorrect password.")
        
    return student

@app.post("/signup", response_model=schemas.Student)
def signup(student: schemas.StudentCreate, db: Session = Depends(get_db)):
    existing_student = db.query(models.Student).filter(models.Student.student_id == student.student_id).first()
    if existing_student:
        raise HTTPException(status_code=400, detail="Student ID already exists. Please login.")
    
    new_student = models.Student(
        **student.dict(),
        recommended_course=determine_course(student.interest_area, student.skills),
        code_solved=0,
        mcq_solved=0,
        hours_spent=0.0
    )
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    return new_student

@app.post("/enroll/{student_id}")
def enroll(student_id: int, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.student_id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    student.is_enrolled = True
    db.commit()
    return {"message": "Successfully enrolled", "course": student.recommended_course}

@app.post("/update_time")
def update_time(time_data: schemas.TimeUpdate, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.student_id == time_data.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    hours_to_add = time_data.seconds_added / 3600.0
    student.hours_spent += hours_to_add
    db.commit()
    return {"hours_spent": student.hours_spent}

@app.get("/students/{student_id}", response_model=schemas.Student)
def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(models.Student).filter(models.Student.student_id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@app.get("/students/", response_model=List[schemas.Student])
def read_students(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    students = db.query(models.Student).offset(skip).limit(limit).all()
    return students
