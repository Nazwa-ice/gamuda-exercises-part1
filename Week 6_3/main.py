# from fastapi import FastAPI
# from pydantic import BaseModel
# from typing import List, Optional

# app = FastAPI()

# class Receipt(BaseModel):
#     date: str
#     terminal: str
#     transaction: str
#     amount_RM: float

# atm_database =[
#     {
#     "date":"06/08/2026",
#     "terminal":"642251",
#     "transaction":"WITHDRAWAL",
#     "amount_RM":"500.01",
#     "password":"P@$$w0rd123",
#     "house_possessed":6,
#     "car_possessed":7
#     }
# ]

# @app.get("/receipt-with-no-model")
# def get_receipt_no_model():
#     return atm_database

# @app.get("/receipt-with-model", response_model=List[Receipt])
# def get_receipt_with_model():
#     return atm_database

from fastapi import FastAPI
from Router import right_window, left_window

app=FastAPI()

app.include_router(
    right_window.router,
    prefix="/right",
    tags=["Right Window Buttons"]
)

app.include_router(
    left_window.router,
    prefix="/left",
    tags=["Left Window Buttons"]
)