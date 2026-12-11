import os

LINE = ("Day nine without water. I am rationing my last green leaf "
        "and telling the succulent you were always the favorite.")

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(LINE + "\n")
print(LINE)
