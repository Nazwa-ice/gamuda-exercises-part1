import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model = "gemini-3.5-flash-lite",
    google_api_key = os.getenv("GEMINI_API_KEY"),
)
llm_with_url = llm.bind_tools([{"url_context": {}}])
URL = "https://www.nst.com.my/business/economy/2026/10/1561740/ringgit-opens-higher-ai-investment-concerns-weigh-greenback"

chain = llm_with_url | StrOutputParser()

response = chain.invoke([
    HumanMessage(content=f"Write a concise summary of this page in malay: {URL}")
])

print(response)