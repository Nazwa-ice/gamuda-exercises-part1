import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import FewShotPromptTemplate, PromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash", api_key=GEMINI_API_KEY)

# 1. Added "NPK_composition" to every example
examples = [
    {
        "image": "Picture of Banana taken", 
        "action": "Approve", 
        "NPK_composition": "High Potassium (K), Low Nitrogen (N)"
    },
    {
        "image": "Picture of Plastic was taken", 
        "action" : "Reject", 
        "NPK_composition": "None (Inorganic / N/A)"
    },
    {
        "image": "Image of blank canvas/wall was taken", 
        "action" : "Reject", 
        "NPK_composition": "None (N/A)"
    },
    {
        "image": "Picture of food waste that can be fertilized", 
        "action": "Approve", 
        "NPK_composition": "Balanced Nitrogen (N) and Potassium (K)"
    },
    {
        "image": "Picture of food waste that CANNOT be fertilized", 
        "action": "Reject", 
        "NPK_composition": "Unsuitable (Oily/Dairy waste - N/A)"
    },
]

# 2. Included \nNPK Composition: {NPK_composition} inside the template string
example_prompt = PromptTemplate(
    input_variables=["image", "action", "NPK_composition"],
    template="Image Review: {image}\nAction: {action}\nNPK Composition: {NPK_composition}"
)

# 3. Updated instructions to tell Gemini to output both lines
prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    prefix=(
        "You are an image analyzer that checks if food waste in an image can be fertilized.\n"
        "Analyze the provided image description and respond strictly in this format:\n"
        "Action: [Approve or Reject]\n"
        "NPK Composition: [Estimated NPK profile or N/A]\n"
    ),
    suffix="Image Review: {input}\nAction:",
    input_variables=["input"]   
)

chain = prompt | llm | StrOutputParser()

print("Image Review Analyzer (type 'quit' to exit)")
while True:
    review = input("Enter image description: ").strip()
    if not review:
        continue
    if review.lower() == 'quit':
        break
    try:
        response = chain.invoke({"input": review})
        print("-" * 40)
        print(f"Action:{response.strip()}")
        print("-" * 40)
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")