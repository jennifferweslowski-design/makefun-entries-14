"""A single sharp BTC call for tomorrow: exact close plus catalyst."""

from pathlib import Path

CLOSE = 98640
CATALYST = (
    "spot ETF inflows return after the CPI print, and short covering "
    "through $97,500 forces momentum desks to chase"
)


def call() -> str:
    line = f"BTC closes tomorrow at ${CLOSE:,}, up on the day: {CATALYST}."
    assert len(line) <= 160 and "$" in line, len(line)
    return line


def main() -> None:
    line = call()
    target = Path("/output/entry.txt")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(line + "\n", encoding="utf-8")
    print(line)


if __name__ == "__main__":
    main()
