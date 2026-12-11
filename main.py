import os

LINE = ("I would have been on time, but my cat sat on my calendar, "
        "deleted the reminder with her tail, and then looked so proud "
        "of her first meeting that I had to stay and applaud.")

assert len(LINE) <= 200, len(LINE)
os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(LINE + "\n")
print(LINE)
