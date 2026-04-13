from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai

# Setup
genai.configure(api_key="AIzaSyC45s2lUgOKRD6GAYggDG4k2snnZ98yiyg")

# --- AUTO-DETECT MODEL ---
print("Scanning for available models...")
available_models = [m.name for m in genai.list_models() if 'generateContent' in m.supported_generation_methods]

if not available_models:
    raise Exception("No AI models found for this API key!")

# We pick the first one on the list (usually the best one)
SELECTED_MODEL = available_models[0]
print(f"Using Model: {SELECTED_MODEL}")

model = genai.GenerativeModel(SELECTED_MODEL)
# -------------------------

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CharacterRequest(BaseModel):
    name: str
    vibe: str

@app.post("/forge")
async def forge_character(request: CharacterRequest):
    try:
        prompt = f"Create a profile for {request.name} in a {request.vibe} setting. Include backstory and tactical gear."
        response = model.generate_content(prompt)
        return {"result": response.text}
    except Exception as e:
        return {"error": str(e)}