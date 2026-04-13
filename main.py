from fastapi import FastAPI
from pydantic import BaseModel
import google.generativeai as genai

# Setup the AI Engine (Replace with your actual key!)
genai.configure(api_key="AIzaSyC45s2lUgOKRD6GAYggDG4k2snnZ98yiyg")
model = genai.GenerativeModel('gemini-1.5-flash')

app = FastAPI()

class CharacterRequest(BaseModel):
    name: str
    vibe: str

@app.post("/forge")
async def forge_character(request: CharacterRequest):
    prompt = f"Create a character profile for {request.name} in a {request.vibe} setting. Give a story and tactical gear description."
    response = model.generate_content(prompt)
    return {"character_data": response.text}