from fastapi import FastAPI , Depends,HTTPException

from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session

from typing import List

import crud as crud 
import model as model
import schemas as schemas
from database import get_db

app=FastAPI()

app.add_middleware(CORSMiddleware,
                   allow_origins=["https://localhost:5173","http://localhost:3000"],allow_credentials=True,allow_headers=["*"],allow_methods=["*"])

@app.post("/expenses",response_model=schemas.ExpenseResponse,status_code=201)
def create_expense(expense:schemas.ExpenseCreate,db:Session=Depends(get_db)):
    return crud.create_expense(db,expense)

@app.get("/expenses",response_model=List[schemas.ExpenseResponse])
def get_expense(db:Session=Depends(get_db)):
    return crud.get_expenses(db)

@app.get("/expenses/{expense_id}",response_model=schemas.ExpenseResponse)
def get_expense(expense_id:int,db:Session=Depends(get_db)):
    expense=crud.get_expense(db,expense_id)

    if expense is None:
        raise HTTPException(status_code=404,detail="Expenses does not exit")


    return expense

@app.put("/expenses/{expense_id}",response_model=schemas.ExpenseResponse)
def update_expense(expense_id:int,expense:schemas.ExpenseCreate,db:Session=Depends(get_db)):
    update_expense=crud.update_expense(db,expense_id,expense)

    if update_expense is None:
        raise HTTPException(status_code=404,detail="Expense Not found")
    return update_expense


@app.delete("/expenses/{expense_id}")
def delete_expense(expense_id:int,db:Session=Depends(get_db)):
    delete_expense=crud.delete_expense(db,expense_id)
    if delete_expense is None:
        raise HTTPException(status_code=404,detail="Expense Not found")


    return {"message":"expense deleted successfully"}
