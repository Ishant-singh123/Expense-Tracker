from sqlalchemy.orm import Session
import model as model
import database as database
import schemas


def create_expense(db:Session,expense:schemas.ExpenseCreate):
    new_expense=model.Expense(title=expense.title,amount=expense.amount,category=expense.category,expense_date=expense.expense_date,
                              description=expense.description)

    db.add(new_expense)
    db.commit()
    db.refresh(new_expense)
    return new_expense



def get_expenses(db:Session):
    return db.query(model.Expense).all()

def get_expense(db:Session,expense_id:int):
    return db.query(model.Expense).filter(model.Expense.id==expense_id).first()


def update_expense(db:Session,expense_id:int,expense:schemas.ExpenseCreate):
    existing_expense=get_expense(db,expense_id)

    if existing_expense is None:
        return None

    existing_expense.title=expense.title
    existing_expense.amount=expense.amount
    existing_expense.category=expense.category
    existing_expense.expense_date=expense.expense_date
    existing_expense.description=expense.description

    db.commit()
    db.refresh(existing_expense)
    return existing_expense



def delete_expense(db:Session,expense_id:int):
    existing_expense=get_expense(db,expense_id)

    if existing_expense is None:
        return None

    db.delete(existing_expense)
    db.commit()

    return existing_expense


