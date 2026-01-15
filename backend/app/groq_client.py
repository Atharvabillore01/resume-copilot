import os
from groq import Groq

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def call_groq(prompt: str):
    res = client.chat.completions.create(
        model="llama3-8b-8192",
        temperature=0.2,
        max_tokens=500,
        messages=[
            {"role": "system", "content": "You are a precise resume advisor."},
            {"role": "user", "content": prompt}
        ]
    )
    return res.choices[0].message.content
