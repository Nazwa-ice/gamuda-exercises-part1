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