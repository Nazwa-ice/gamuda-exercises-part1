import os
from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from langgraph.checkpoint.memory import InMemorySaver
from langchain_core.messages import HumanMessage

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

agent = create_agent(
    model=llm,
    checkpointer=InMemorySaver()
)

config = {"configurable":{"thread_id":1}}

response = agent.invoke({"messages": [HumanMessage(content=" Hi! your name is Sparkle. My name is Choco Lava. I love to eat ayam gepuk. We always talk about the things we love.")]}, config)
print(response["messages"][-1].text)

response = agent.invoke({"messages": [HumanMessage(content="What's your name? What's my name? What is my favourite food? What we always talk about?")]}, config)
print(response["messages"][-1].text)