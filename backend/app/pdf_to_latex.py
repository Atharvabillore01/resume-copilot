import pdfplumber

def pdf_to_text(path: str) -> str:
    text = ""
    with pdfplumber.open(path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text

def text_to_latex(text: str) -> str:
    lines = text.split("\n")
    latex = "\\section*{Experience}\n\\begin{itemize}\n"
    for line in lines:
        if len(line.strip()) > 5:
            latex += f"\\item {line}\n"
    latex += "\\end{itemize}"
    return latex
