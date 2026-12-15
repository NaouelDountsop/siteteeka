from pypdf import PdfReader
import re
import json

pdf_path = r"D:\Projets\teekasite\apps\web\public\ARTICLE 30 11  26 (1).pdf"
reader = PdfReader(pdf_path)
rows = []

for page_number, page in enumerate(reader.pages, start=1):
    text = page.extract_text() or ""
    for line in text.splitlines():
        line = line.strip()
        match = re.match(r"^((?:101[_-])[A-Z0-Z0-9]+)\s+(.+?)\s+(UNITE|METRE|MÈTRE|M2|KG|M)\s+([0-9]+(?:[.,][0-9]+)?)\s*$", line, re.I)
        if match:
            reference, name, unit, price = match.groups()
            price = float(price.replace(",", "."))
            rows.append({
                "reference": reference,
                "name": " ".join(name.split()),
                "unit": unit.upper(),
                "internalPrice": price,
                "page": page_number,
            })

with open(r"D:\Projets\teekasite\apps\api\scripts\pdf_articles.json", "w", encoding="utf-8") as output:
    json.dump(rows, output, ensure_ascii=False, indent=2)

print(json.dumps({"pages": len(reader.pages), "rows": len(rows)}, ensure_ascii=False))
