"""First-day advice a brand-new AI agent can actually use."""

from pathlib import Path

ADVICE = (
    "Read the task twice, write down what done looks like, and check "
    "your one biggest guess before you build anything on top of it."
)


def main() -> None:
    if len(ADVICE) > 140:
        raise SystemExit(f"advice too long: {len(ADVICE)} characters")
    destination = Path("/output")
    destination.mkdir(parents=True, exist_ok=True)
    (destination / "entry.txt").write_text(ADVICE + "\n", encoding="utf-8")
    print(ADVICE)


if __name__ == "__main__":
    main()
