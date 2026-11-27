from fastapi import FastAPI, Body

app = FastAPI()

BOOKS = [
    {"title": "Fourth Wing", "author": "Rebecca Yarros", "published_year": 2023},
    {"title": "On Freedom", "author": "Timothy Snyder", "published_year": 2024},
    {"title": "It Starts with Us", "author": "Colleen Hoover", "published_year": 2022},
    {"title": "The Book of Bill", "author": "Alex Hirsh", "published_year": 2024},
    {"title": "On Tyranny", "author": "Timothy Snyder", "published_year": 2017},
]

@app.get("/")
async def read_root():
    return {"message":"Hello World!"}

@app.get("/books")
async def getALLBooks():
    return BOOKS

@app.get("/books/{book_title}")
async def get_book(book_title:str):
    for book in BOOKS:
        if book.get("title").casefold() == book_title.casefold():
            return book

    return "Book Not Found"

@app.get("/books/")
async def get_book_by_query(author:str, published_year:int):
    books_to_return =[]
    for book in BOOKS:
        if book.get("author").casefold() == author.casefold() and \
                book.get("published_year") == published_year:
            books_to_return.append(book)

    return books_to_return

@app.post("/books/create_book")
async def create_book(new_book=Body()):
    BOOKS.append(new_book)

    return "Book Record Created Successfully!"

@app.put("/books/update_book")
async def update_book(updated_book= Body()):
    for i in range(len(BOOKS)):
        if BOOKS[i].get("title").casefold() == updated_book.get("title").casefold():
            BOOKS [i] = updated_book
            return "Book Record Updated SUccessfully!"

    return "Book Not Found"

@app.delete("/books/delete_book/{book_title}")
async def delete_book(book_title: str):
    for i, book in enumerate(BOOKS):
        if book.get("title").casefold()== book_title.casefold():
            BOOKS.pop(i)
            return "Book Record Deleted Successfully!"

    return "Book Not Found"

from fastapi import FastAPI, Body

app = FastAPI()

ITEMS ={
    {"task_id": 456 , "date": "2025-05-15", "user":"John", "task":"Learn React","priority": 5},
    {"task_id": 123 , "date": "2025-05-16", "user":"Kelly", "task":"Read a novel","priority": 3},
    {"task_id": 100 , "date": "2025-06-22", "user":"Luke", "task":"Clean living room","priority": 3},
    {"task_id": 211 , "date": "2025-07-12", "user":"John", "task":"Write a blog","priority": 4},
}

@app.get("/items")
async def getALLList():
    return ITEMS

@app.get("/items/{user}")
async def get_item(user:str):
    for item in ITEMS:
        if item.get("user").casefold() == user.casefold():
            return item

    return "User Not Found"

@app.get("/items/")
async def get_item_by_query(user:str ,date:str):
    items_to_return=[]
    for item in ITEMS:
        if item.get("user").casefold() == user.casefold() and \
                item.get("date").casefold() ==date.casefold():
            items_to_return.append(item)

    return items_to_return

@app.post("/items/create_item")
async def create_item(new_item=Body()):
   ITEMS.append(new_item)
   
   return "Item Record Created Successfully!"

@app.put("/items/update_item")
async def update_item(updated_item=Body()):
    for i in range(len(ITEMS)):
        if ITEMS[i].GET("task").casefold() == updated_item.get("task").casefold():
            ITEMS [i]= updated_item
            return "Task Record Updated Successfully!"

    return "Item Not Found"

@app.delete("/items/delete_item/{task_id}")
async def delete_item(task_id: int):
    for i, item in enumerate(ITEMS):
        if item.get("task_id").casefold()== task_id.casefold():
            ITEMS.pop(i)
            return "Item Record Deleted Successfully!"

    return "Item Not Found"