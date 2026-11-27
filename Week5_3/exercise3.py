def greet_user():
    print ("Hello, welcome to the program!")
    print("I hope you have a great experience.")
    print ("Lets get started")
greet_user()
greet_user()

def calculate_area(length,width):
    area= length * width
    return area
result=calculate_area(2,3)
print(f"Area:{result}")

fruits =["apple","banana","orange"]
fruits.append("grape")
fruits.insert(1,"mango")
fruits.remove("apple")
print(fruits)
print(fruits[0])
print(fruits[-1])

numbers=[3,1,4,1,5,9,2]
numbers.sort()
print(numbers)
numbers.reverse()
print(numbers)
print(numbers.count(1))
print(numbers.index(1))

todos=[]
todos.append("Buy groceries")
todos.append("Clean the house")
todos.append("Pay bills")
print("To-Do Lists: ")
for index, task in enumerate(todos,1):
    print(f"{index}.{task}")

person={
    "name":"Alice",
    "age":30,
    "city":"New York"
}
print(person["name"])
person["email"]="alice@email.com"
print(person)
for key in person:
    print (key)
for value in person.values():
    print(value)
for key, value in person.items():
    print(f"{key}:{value}")

try:
    result =10/0
except:
    print("Error:cannot divide by zero.")
finally:
    print("Closing...")

try:
    numerator=10
    denominator=int(input("Enter a denominator: "))
    result=numerator/denominator
except:
    print("Error:cannot divide by zero!")
else:
    print(f"Success! Result= {result}")
finally:
    print("Closing...")
