age =20
if age>=18:
    print("Adult.")
else:
    print ("Minor.")

age=19
if age>= 18 and age <=20:
    print("Freshman")
elif age>20 and age <=22:
    print ("Sophomore")
elif age>22:
    print("Graduate")


# and = Both sides must be true
# or = at least one sides must be true 
# not = flips True to False, false to true

age=5
print (age> 0 and age<10)
print (age>0 or age> 10)
print (not(age>3))

a =1
b =1
c =0
d = a and b and (not c)

print(f"a={a}")
print(f"b={b}")
print(f"c={c}")
print(f"d=a and b and(not c)={d}")

for i in range (1,6):
    print (f"Number: {i}")

for i in range (1,6):
    print (f"Number: {i}")
    if i==3:
        break
print ("Loop ended")

for i in range (1,11):
    if i%2==0:
        continue
        print (f"Odd number: {i}")
print("Loop ended")