import os
import json

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def extract_disaster_information(report: str):

    prompt = f"""
You are an AI disaster information extraction system.

Extract the disaster report into VALID JSON.

Return ONLY JSON.

Fields:

resource_type
quantity
unit
people_affected
urgency
description

Rules:

- resource_type MUST be exactly one of:
  Water, Food, Medicine, Shelter, Rescue Team, Clothing

- If multiple resources are mentioned, choose the MOST CRITICAL one.

Priority order:
Medicine > Rescue Team > Water > Food > Shelter > Clothing

- urgency must be exactly one of:
  Low, Medium, High, Critical

- quantity must be an integer.

- If quantity is missing, estimate it using people affected.

- unit must be one of:
  Bottles, Meals, Kits, Units, People

- Keep description under 25 words.

Disaster Report:
{report}
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt,
    )

    text = response.text.strip()

    if text.startswith("```"):
        text = text.replace("```json", "").replace("```", "").strip()

    data = json.loads(text)

    # Normalize numeric fields
    data["quantity"] = int(data["quantity"])
    data["people_affected"] = int(data["people_affected"])

    return data