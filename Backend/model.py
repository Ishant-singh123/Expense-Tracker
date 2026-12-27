from sqlalchemy import Integer,Column,String,Date,Numeric
from database import Base



class Expense(Base):
    __tablename__="expenses"

    id=Column(Integer,index=True,primary_key=True)

    title=Column(String(100),nullable=False)

    amount=Column(Numeric(10,2),nullable=False)

    category=Column(String(50),nullable=False)

    expense_date=Column(Date,nullable=False)

    description=Column(String(500),nullable=True)

    
