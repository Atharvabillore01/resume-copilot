import re

def parse_latex(latex: str):
    bullets = re.findall(r"\\item (.+)", latex)
    return [
        {"id": f"b{i}", "text": b, "tags": []}
        for i, b in enumerate(bullets)
    ]
