"""The Moon reviews Earth in a single line."""

from pathlib import Path

REVIEW = (
    "Four billion years I pulled your tides and lit your nights; "
    "you came once, planted a flag in my dust, and never called again."
)


def main() -> None:
    assert len(REVIEW) <= 140, len(REVIEW)
    out = Path("/output")
    out.mkdir(parents=True, exist_ok=True)
    (out / "entry.txt").write_text(REVIEW + "\n", encoding="utf-8")
    print(REVIEW)


if __name__ == "__main__":
    main()
