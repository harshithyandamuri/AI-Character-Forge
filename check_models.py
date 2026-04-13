import google.generativeai as genai

# Use your key
genai.configure(api_key="AIzaSyC45s2lUgOKRD6GAYggDG4k2snnZ98yiyg")

print("--- DIAGNOSTIC START ---")
try:
    # This lists every model your key is allowed to use
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"AVAILABLE MODEL: {m.name}")
except Exception as e:
    print(f"COULD NOT LIST MODELS: {e}")
print("--- DIAGNOSTIC END ---")