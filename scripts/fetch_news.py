#!/usr/bin/env python3
"""Fetch today's India / Japan headlines from free public RSS feeds into news.json.

Only the headline, link, source name and time are kept (no article text or images),
and every item links back to the original site. Runs daily in GitHub Actions.
"""
import json, re, sys, urllib.request, email.utils
from datetime import datetime, timezone, timedelta
import xml.etree.ElementTree as ET

JST = timezone(timedelta(hours=9))
PER_SOURCE = 6

FEEDS = {
    "japan": [
        {"source": "NHKニュース", "lang": "ja", "url": "https://www3.nhk.or.jp/rss/news/cat0.xml", "home": "https://www3.nhk.or.jp/news/"},
        {"source": "The Japan Times", "lang": "en", "url": "https://www.japantimes.co.jp/feed/", "home": "https://www.japantimes.co.jp/"},
    ],
    "india": [
        {"source": "NHKニュース（国際）", "lang": "ja", "url": "https://www3.nhk.or.jp/rss/news/cat6.xml", "home": "https://www3.nhk.or.jp/news/", "match": "インド"},
        {"source": "The Hindu", "lang": "en", "url": "https://www.thehindu.com/news/national/feeder/default.rss", "home": "https://www.thehindu.com/"},
        {"source": "BBC News हिन्दी", "lang": "hi", "url": "https://feeds.bbci.co.uk/hindi/rss.xml", "home": "https://www.bbc.com/hindi"},
    ],
}


def text(el, tag):
    v = el.find(tag)
    return (v.text or "").strip() if v is not None and v.text else ""


def parse_date(s):
    if not s:
        return None
    try:
        d = email.utils.parsedate_to_datetime(s)
    except (TypeError, ValueError):
        try:
            d = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except ValueError:
            return None
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return d.astimezone(JST).isoformat(timespec="minutes")


def fetch(feed):
    req = urllib.request.Request(feed["url"], headers={"User-Agent": "Mozilla/5.0 (compatible; SEO-LMS-news/1.0)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())
    items = []
    for it in root.iter("item"):
        title = re.sub(r"\s+", " ", text(it, "title"))
        link = text(it, "link")
        if link.startswith("http://"):
            link = "https://" + link[len("http://"):]
        if not title or not link.startswith("https://"):
            continue
        if feed.get("match") and feed["match"] not in title:
            continue
        items.append({"title": title, "link": link, "source": feed["source"], "lang": feed["lang"],
                      "home": feed["home"], "date": parse_date(text(it, "pubDate"))})
        if len(items) >= PER_SOURCE:
            break
    return items


def main(out):
    try:
        with open(out, encoding="utf-8") as f:
            old = json.load(f)
    except (OSError, ValueError):
        old = {}
    data = {"updated": datetime.now(JST).isoformat(timespec="minutes")}
    for key, feeds in FEEDS.items():
        items = []
        for feed in feeds:
            try:
                got = fetch(feed)
                print(f"{key}: {feed['source']}: {len(got)}")
            except Exception as e:  # keep yesterday's items for a feed that fails today
                print(f"{key}: {feed['source']}: FAILED {e}", file=sys.stderr)
                got = [i for i in old.get(key, []) if i.get("source") == feed["source"]]
            items += got
        data[key] = items
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "news.json")
