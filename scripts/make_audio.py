"""Record every Hebrew word and sentence once, using Google Cloud Text-to-Speech.

  export GOOGLE_TTS_KEY=your-key
  python3 scripts/make_audio.py

Run it on your own computer. Never put the key in the repository or the website.
The default voice is Chirp 3 HD "Kore"; set KAV_VOICE to use another he-IL voice. Delete an mp3 to have it recorded again.
"""
import base64, hashlib, json, os, pathlib, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = os.environ.get("KAV_TTS_URL", "https://texttospeech.googleapis.com/v1/text:synthesize")
VOICE = os.environ.get("KAV_VOICE", "he-IL-Chirp3-HD-Kore")


def texts():
    raw = (ROOT / "course.js").read_text(encoding="utf-8")
    course = json.loads(raw[raw.index("{"):raw.rindex("}") + 1])
    for line in course["lines"]:
        for lesson in line["lessons"]:
            for item in lesson["words"] + lesson.get("sentences", []):
                yield item.get("say", item["he"])
                if "say" not in item:  # single words used as tiles
                    for ch in ".,?!":
                        item["he"] = item["he"].replace(ch, "")
                    yield from item["he"].split()


def record(text, key):
    body = json.dumps({
        "input": {"text": text},
        "voice": {"languageCode": "he-IL", "name": VOICE},
        "audioConfig": {"audioEncoding": "MP3", "speakingRate": 0.9},
    }).encode()
    req = urllib.request.Request(URL, body, {"Content-Type": "application/json", "X-Goog-Api-Key": key})
    with urllib.request.urlopen(req) as r:
        return base64.b64decode(json.load(r)["audioContent"])


def main():
    key = os.environ.get("GOOGLE_TTS_KEY")
    if not key:
        raise SystemExit("Set GOOGLE_TTS_KEY first.")
    index = {}
    for text in dict.fromkeys(texts()):
        name = hashlib.sha1(text.encode()).hexdigest()[:12] + ".mp3"
        path = ROOT / "audio" / name
        if not path.exists():
            path.write_bytes(record(text, key))
            print("recorded", text)
        index[text] = name
    (ROOT / "audio" / "index.js").write_text(
        "window.KAV_AUDIO = " + json.dumps(index, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(len(index), "clips ready")


if __name__ == "__main__":
    main()
