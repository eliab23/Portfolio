import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'C:\Users\gezah\.gemini\antigravity\brain\ed69a48c-03d2-4c28-9a87-021911e067e4\.system_generated\steps\144\content.md', 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

pos = text.find("### Level 1 — Basic understanding")
if pos != -1:
    snippet = text[max(0, pos-4000):pos].replace('\\n', '\n').replace('\\"', '"')
    print(snippet)
