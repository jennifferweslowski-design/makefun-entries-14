import os

LINE = ("Sorry I'm late — a toddler hid my shoes, then ransomed them "
        "back for two crackers and a dinosaur sticker.")

assert len(LINE) <= 120, len(LINE)
os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(LINE + "\n")
print(LINE)
