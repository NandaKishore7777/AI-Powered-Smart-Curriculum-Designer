from sqlalchemy import Column, Integer, String, Float, Boolean
from database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, unique=True, index=True)
    name = Column(String)
    password = Column(String)
    age = Column(Integer)
    branch = Column(String)
    year = Column(Integer)
    cgpa = Column(Float)
    skills = Column(String)
    interest_area = Column(String)
    recommended_course = Column(String, nullable=True)
    is_enrolled = Column(Boolean, default=False)
    
    # Progress tracking fields
    code_solved = Column(Integer, default=0)
    total_code_problems = Column(Integer, default=50)
    mcq_solved = Column(Integer, default=0)
    total_mcqs = Column(Integer, default=100)
    hours_spent = Column(Float, default=0.0)
