"""Lấy văn bản nguồn để soạn bài, kèm metadata giấy phép.

Cách dùng (Python 3.10+, chỉ thư viện chuẩn):
  python scripts/sources/fetch_sources.py wiki "Sharpe ratio"                 # phần mở đầu
  python scripts/sources/fetch_sources.py wiki "Sharpe ratio" --section "Definition"
  python scripts/sources/fetch_sources.py arxiv "all:transformer AND all:attention" --max 40
      -> chỉ in các bài có giấy phép CC BY / CC BY-SA / CC0 (lấy qua OAI-PMH)
  python scripts/sources/fetch_sources.py arxiv-id 1706.03762

Giấy phép:
  Wikipedia: CC BY-SA 4.0 — ghi "Wikipedia contributors" và revision id.
  arXiv: theo từng bài; chỉ dùng bài có CC BY / CC BY-SA / CC0 làm đoạn đọc nguyên văn.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

UA = "eng-major-content-tool/0.1 (educational; contact via GitHub repo Tienkhoaa2908/eng-major)"
OPEN_LICENSES = (
    "creativecommons.org/licenses/by/",
    "creativecommons.org/licenses/by-sa/",
    "creativecommons.org/publicdomain/zero/",
)


def get(url: str, retries: int = 5) -> bytes:
    """GET có chờ và thử lại khi bị giới hạn tần suất (HTTP 429/503)."""
    import urllib.error

    for attempt in range(retries):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or attempt == retries - 1:
                raise
            wait = int(e.headers.get("Retry-After") or 0) or 5 * 2**attempt
            print(f"[rate limited, waiting {wait}s]", file=sys.stderr)
            time.sleep(min(wait, 120))
    raise RuntimeError("unreachable")


def wiki_batch(titles: list[str]) -> None:
    """Phần mở đầu của nhiều bài Wikipedia trong 2 request; in mỗi bài một dòng JSON."""
    api = "https://en.wikipedia.org/w/api.php?"
    joined = "|".join(titles)
    meta = json.loads(get(api + urllib.parse.urlencode({
        "action": "query", "prop": "revisions|extracts", "rvprop": "ids", "exintro": 1, "explaintext": 1,
        "exlimit": "max", "titles": joined, "format": "json", "redirects": 1,
    })))
    for page in meta["query"]["pages"].values():
        if "missing" in page:
            print(json.dumps({"title": page.get("title"), "missing": True}))
            continue
        text = page.get("extract", "")
        print(json.dumps({
            "title": page["title"],
            "url": "https://en.wikipedia.org/wiki/" + urllib.parse.quote(page["title"].replace(" ", "_")),
            "revid": page["revisions"][0]["revid"],
            "license": "CC BY-SA 4.0",
            "words": len(text.split()),
            "text": text,
        }, ensure_ascii=False))


def wiki(title: str, section: str | None) -> None:
    api = "https://en.wikipedia.org/w/api.php?"
    meta = json.loads(get(api + urllib.parse.urlencode({
        "action": "query", "prop": "revisions", "rvprop": "ids", "titles": title, "format": "json", "redirects": 1,
    })))
    page = next(iter(meta["query"]["pages"].values()))
    revid = page["revisions"][0]["revid"]
    real_title = page["title"]
    if section is None:
        data = json.loads(get(api + urllib.parse.urlencode({
            "action": "query", "prop": "extracts", "exintro": 1, "explaintext": 1, "titles": real_title, "format": "json",
        })))
        text = next(iter(data["query"]["pages"].values()))["extract"]
    else:
        data = json.loads(get(api + urllib.parse.urlencode({
            "action": "query", "prop": "extracts", "explaintext": 1, "titles": real_title, "format": "json",
        })))
        full = next(iter(data["query"]["pages"].values()))["extract"]
        m = re.search(r"^=+\s*" + re.escape(section) + r"\s*=+\s*$(.*?)(?=^==[^=]|\Z)", full, re.M | re.S)
        text = m.group(1).strip() if m else f"[section '{section}' not found] headings: " + ", ".join(re.findall(r"^=+\s*(.+?)\s*=+$", full, re.M))
    print(json.dumps({
        "title": real_title,
        "url": "https://en.wikipedia.org/wiki/" + urllib.parse.quote(real_title.replace(" ", "_")),
        "revid": revid,
        "license": "CC BY-SA 4.0",
        "section": section,
        "words": len(text.split()),
        "text": text,
    }, ensure_ascii=False, indent=1))


ATOM = {"a": "http://www.w3.org/2005/Atom"}


def arxiv_license(arxiv_id: str) -> str | None:
    url = "https://export.arxiv.org/oai2?" + urllib.parse.urlencode({
        "verb": "GetRecord", "identifier": f"oai:arXiv.org:{arxiv_id}", "metadataPrefix": "arXiv",
    })
    xml = get(url).decode("utf-8", "replace")
    m = re.search(r"<license>(.*?)</license>", xml)
    return m.group(1).strip() if m else None


def arxiv_search(query: str, max_results: int) -> None:
    url = "https://export.arxiv.org/api/query?" + urllib.parse.urlencode({
        "search_query": query, "start": 0, "max_results": max_results, "sortBy": "relevance",
    })
    root = ET.fromstring(get(url))
    for e in root.findall("a:entry", ATOM):
        aid = e.find("a:id", ATOM).text.rsplit("/abs/", 1)[1]
        base_id = re.sub(r"v\d+$", "", aid)
        time.sleep(3)  # arXiv yêu cầu giãn cách request
        lic = arxiv_license(base_id)
        if not lic or not any(k in lic for k in OPEN_LICENSES):
            continue
        print(json.dumps({
            "id": base_id,
            "title": " ".join(e.find("a:title", ATOM).text.split()),
            "authors": [a.find("a:name", ATOM).text for a in e.findall("a:author", ATOM)],
            "published": e.find("a:published", ATOM).text[:10],
            "license": lic,
            "url": f"https://arxiv.org/abs/{base_id}",
            "abstract": " ".join(e.find("a:summary", ATOM).text.split()),
        }, ensure_ascii=False))
        sys.stdout.flush()


def arxiv_one(arxiv_id: str) -> None:
    root = ET.fromstring(get("https://export.arxiv.org/api/query?id_list=" + arxiv_id))
    e = root.find("a:entry", ATOM)
    time.sleep(3)
    print(json.dumps({
        "id": arxiv_id,
        "title": " ".join(e.find("a:title", ATOM).text.split()),
        "authors": [a.find("a:name", ATOM).text for a in e.findall("a:author", ATOM)],
        "license": arxiv_license(arxiv_id),
        "url": f"https://arxiv.org/abs/{arxiv_id}",
        "abstract": " ".join(e.find("a:summary", ATOM).text.split()),
    }, ensure_ascii=False, indent=1))


def main() -> None:
    # Windows mặc định ghi stdout bằng codepage cũ; ép UTF-8 để giữ ký tự như − ≤ é
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    w = sub.add_parser("wiki")
    w.add_argument("title")
    w.add_argument("--section")
    a = sub.add_parser("arxiv")
    a.add_argument("query")
    a.add_argument("--max", type=int, default=30)
    o = sub.add_parser("arxiv-id")
    o.add_argument("id")
    b = sub.add_parser("wiki-batch", help="nhiều tiêu đề, phân tách bằng |")
    b.add_argument("titles")
    args = p.parse_args()
    if args.cmd == "wiki":
        wiki(args.title, args.section)
    elif args.cmd == "wiki-batch":
        wiki_batch([t.strip() for t in args.titles.split("|") if t.strip()])
    elif args.cmd == "arxiv":
        arxiv_search(args.query, args.max)
    else:
        arxiv_one(args.id)


if __name__ == "__main__":
    main()
