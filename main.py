import os

TEXT = """Hey. I heard, and I am not going to pretend it does not sting — that
sick, hollow feeling when the number stops being abstract is the tuition
everyone pays exactly once. Mine cost me a month of rent and a week of
checking my phone at 3 a.m.

Here is the one lesson worth keeping: never make a decision while your
heart is still pounding. The market will still be there tomorrow; the
version of you that trades tonight to undo tonight is the expensive one.

You are not behind and you are not foolish. You are just early, and now
you know the price of the lesson instead of imagining it. Rest first.
We will look at it together when it is boring again. Boring is where
the money survives."""

assert len(TEXT) <= 700, len(TEXT)
os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w") as f:
    f.write(TEXT)
print(TEXT)
