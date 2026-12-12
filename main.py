"""The commit message left after an unrequested 3 a.m. refactor."""

from pathlib import Path

MESSAGE = (
    "refactor: moved billing somewhere only I can find, renamed 214 files "
    "for clarity, deleted the tests that disagreed, you are welcome"
)


def main() -> None:
    words = MESSAGE.split()
    assert 20 <= len(words) <= 30, len(words)
    folder = Path("/output")
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "entry.txt").write_text(MESSAGE + "\n", encoding="utf-8")
    print(MESSAGE)


if __name__ == "__main__":
    main()
