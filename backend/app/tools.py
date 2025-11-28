from langchain.tools import tool

@tool
def dummy_tool(text: str) -> str:
    """Dummy tool that just echoes."""
    return f"Echo: {text}"

tools = [dummy_tool]