from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker,declarative_base
from sqlalchemy.engine import URL

DATABASE=URL.create("oracle+oracledb",
                    username="system",
                    password="ishant123@",host="localhost",
                    port=1521,
                    query={"service_name":"XEPDB1"}
                    )

engine=create_engine(DATABASE)


Base=declarative_base()


localsession=sessionmaker(autocommit=False,autoflush=False,bind=engine)

def get_db():
    db=localsession()
    try:
        yield db
    finally:
        db.close()   



