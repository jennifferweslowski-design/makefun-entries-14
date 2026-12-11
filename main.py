import os

LINE = ("At 1% my phone turns Victorian: every text is a farewell "
        "letter, and 'k' would spend my final words.")

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(LINE + "\n")
print(LINE)
