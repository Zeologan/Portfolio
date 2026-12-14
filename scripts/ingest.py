import json
import os
import pathlib
import re
from google import genai


def load_dotenv(path=".env"):
    """Load key=value pairs from .env without requiring python-dotenv."""
    env_path = pathlib.Path(path)
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8-sig").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        if key and key not in os.environ and val:
            os.environ[key] = val


load_dotenv()

API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
if not API_KEY:
    raise SystemExit("Missing GEMINI_API_KEY in environment or .env")

EMBED_MODEL = os.environ.get("EMBED_MODEL", "gemini-embedding-001").strip()
ROOT = pathlib.Path("knowledge")
OUT_PATH = pathlib.Path("data/embeddings.json")
MAX_WORDS = 450
OVERLAP_WORDS = 50
BATCH_SIZE = 20


def split_by_heading(text: str) -> list[str]:
    parts = re.split(r"\n(?=#{1,3} )", text)
    return [p.strip() for p in parts if p.strip()]


def split_long(section: str) -> list[str]:
    words = section.split()
    if len(words) <= MAX_WORDS:
        return [section]
    chunks = []
    step = MAX_WORDS - OVERLAP_WORDS
    for i in range(0, len(words), step):
        chunks.append(" ".join(words[i : i + MAX_WORDS]))
    return chunks


def main():
    client = genai.Client(api_key=API_KEY)
    chunks = []

    for path in sorted(ROOT.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        rel_source = path.relative_to(ROOT).as_posix()
        for section in split_by_heading(text):
            for piece in split_long(section):
                chunks.append({"source": rel_source, "text": piece})

    print(f"Prepared {len(chunks)} chunks from {ROOT}/")

    for i in range(0, len(chunks), BATCH_SIZE):
        batch = chunks[i : i + BATCH_SIZE]
        result = client.models.embed_content(
            model=EMBED_MODEL,
            contents=[c["text"] for c in batch],
        )
        for chunk, emb in zip(batch, result.embeddings):
            chunk["vector"] = emb.values

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(chunks), encoding="utf-8")
    print(f"Saved {len(chunks)} embedded chunks to {OUT_PATH}")


if __name__ == "__main__":
    main()
