import google.generativeai as genai
genai.configure(api_key="AIzaSyC45s2lUgOKRD6GAYggDG4k2snnZ98yiyg")
print("--- DIAGNOSTIC START ---")
try:
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"AVAILABLE MODEL: {m.name}")
except Exception as e:
    print(f"ERROR: {e}")
print("--- DIAGNOSTIC END ---")
