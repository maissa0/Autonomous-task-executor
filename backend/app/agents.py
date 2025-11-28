from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI
from .tools import tools
import os

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0, api_key=os.getenv("OPENAI_API_KEY"))

# Very small working graph
workflow = StateGraph(dict)
workflow.add_node("agent", lambda state: {"output": "Agent ran successfully!"})
workflow.set_entry_point("agent")
workflow.add_edge("agent", END)

graph = workflow.compile()