import os

LINE = ("The robots never took over; my vacuum just started judging "
        "the crumbs, so now I clean before it wakes up.")

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(LINE + "\n")
print(LINE)
