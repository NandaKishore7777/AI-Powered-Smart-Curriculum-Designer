from pydantic import BaseModel
from typing import Optional

class StudentBase(BaseModel):
    student_id: int
    name: str
    age: int
    branch: str
    year: int
    cgpa: float
    skills: str
    interest_area: str

class StudentCreate(StudentBase):
    password: str

class StudentLogin(BaseModel):
    student_id: int
    password: str

class Student(StudentBase):
    id: int
    recommended_course: Optional[str] = None
    is_enrolled: bool = False
    code_solved: int = 0
    total_code_problems: int = 50
    mcq_solved: int = 0
    total_mcqs: int = 100
    hours_spent: float = 0.0

    class Config:
        orm_mode = True

class TimeUpdate(BaseModel):
    student_id: int
    seconds_added: int
