  # example_3.py: ask questions about facts.txt
import os
import certifi
from dotenv import load_dotenv
from pymongo import MongoClient
from langchain_mongodb import MongoDBAtlasVectorSearch
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser
from embeddings import embeddings

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
MONGODB_URI = os.getenv("MONGODB_ATLAS_CLUSTER_URI")

# Initailize the LLM
llm = ChatGoogleGenerativeAI(model = "gemini-3.5-flash-lıte", api_key=GEMINI_API_KEY)
client = MongoClient(MONGODB_URI, tlsCAFile=certifi.where())
DB_NAME = "test_db"
COLLECTION_NAME ="test_collection"
ATLAS_VECTOR_SEARCH_INDEX_NAME = "test-index-1"
MONGODB_COLLECTION = client[DB_NAME][COLLECTION_NAME]

# Vector store and retriever
# k+3 returns the top 3 most relevant facts
vector_store = MongoDBAtlasVectorSearch(
    collection = MONGODB_COLLECTION,
    embedding = embeddings,
    index_name = ATLAS_VECTOR_SEARCH_INDEX_NAME,
    relevance_score_fn= "cosine",
)
retriever = vector_store.as_retriever(search_kwargs={"k":3})
# Define the system promps with instructions for the Ai
system_prompt = (
    """
    You are an intelligent and informative assistance, please answer my question based on facts.txt. 
    CONTEXT:\n{context}
    """
)

prompt = ChatPromptTemplate.from_messages([
    ("system",system_prompt),
    ("human", "{input}"),
])
# Merge the retrieved chunks into one string 
def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

# Prepare the inputs for the prompt
setup_and_retrieval = {
    "context": retriever | format_docs,
    "input": RunnablePassthrough(),
}

# Retrieve, build the prompt, call the LLM, parse the text 
rag_chain = setup_and_retrieval | prompt | llm | StrOutputParser()

#Exceute the query
print("Querying Vector DB...")
response = rag_chain.invoke("Three facts about animals")
print(f"\n AI Response : {response}")
client.close()