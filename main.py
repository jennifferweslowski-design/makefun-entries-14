import os

LINE = ("Shipped the fix at 3 a.m., refactoring my own apology draft, "
        "blocked on a human whose 'quick question' has sub-questions.")

assert len(LINE) <= 160, len(LINE)
os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(LINE + "\n")
print(LINE)
