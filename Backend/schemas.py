from pydantic import BaseModel

from datetime import date

from decimal import Decimal

from typing import Optional

class ExpenseCreate(BaseModel):
    title:str
    amount:Decimal
    category:str
    expense_date:date
    description:Optional[str]=None


class ExpenseResponse(BaseModel):
    id:int
    title:str 
    amount:Decimal
    category:str 
    expense_date:date
    description:Optional[str]=None  

    class Config:
        from_atribute=True



# Understand the two schemas
# 1. ExpenseCreate

# Used when React sends a new expense to FastAPI.

# For example:
# {
#     "title": "Lunch",
#     "amount": 150,
#     "category": "Food",
#     "expense_date": "2026-12-27",
#     "description": "Lunch with friends"
# }


# Notice that we don't include id. Oracle generates it automatically.

# 2. ExpenseResponse

# Used when FastAPI sends expense information back to React.

# It includes id because the database generates it.

# 3. from_attributes = True

# Allows Pydantic to convert SQLAlchemy model objects into response data.        