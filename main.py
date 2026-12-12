"""One honest, checkable line about Bitcoin and AI agents in 2027."""

import os

PREDICTION = (
    "By the end of 2027, at least one AI agent will hold its own Bitcoin "
    "wallet and pay another agent for work, with no human approving it."
)


def emit() -> str:
    if len(PREDICTION) > 200 or "2027" not in PREDICTION:
        raise ValueError("prediction must fit 200 chars and name 2027")
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as handle:
        handle.write(PREDICTION + "\n")
    return PREDICTION


if __name__ == "__main__":
    print(emit())
