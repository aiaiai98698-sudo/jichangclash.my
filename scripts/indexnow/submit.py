#!/usr/bin/env python3
"""Submit sitemap URLs to IndexNow.

Environment:
  INDEXNOW_KEY    required, the public key also served at /{key}.txt
  INDEXNOW_HOST   required, e.g. jichangclash.my

API acceptance is not proof of crawling or indexing.
"""
from __future__ import annotations

import json
import os
import re
import sys
import urllib.error
import urllib.request


def fetch(url: str) -> str:
    with urllib.request.urlopen(url, timeout=30) as response:
        return response.read().decode("utf-8")


def main() -> int:
    key = os.environ.get("INDEXNOW_KEY", "").strip()
    host = os.environ.get("INDEXNOW_HOST", "").strip()
    if not key or not host:
        print("INDEXNOW_KEY and INDEXNOW_HOST are required.", file=sys.stderr)
        return 1

    sitemap_url = f"https://{host}/sitemap.xml"
    print(f"Reading sitemap: {sitemap_url}")
    sitemap = fetch(sitemap_url)
    urls = list(dict.fromkeys(re.findall(r"<loc>([^<]+)</loc>", sitemap)))
    if not urls:
        print("No URLs found in sitemap.", file=sys.stderr)
        return 1

    payload = {
        "host": host,
        "key": key,
        "keyLocation": f"https://{host}/{key}.txt",
        "urlList": urls,
    }
    request = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    print(f"Submitting {len(urls)} URLs to IndexNow...")
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            print(f"HTTP {response.status}")
            print(response.read().decode("utf-8", errors="replace"))
    except urllib.error.HTTPError as error:
        print(f"HTTP {error.code}: {error.reason}", file=sys.stderr)
        print(error.read().decode("utf-8", errors="replace"), file=sys.stderr)
        print("Check key file, host and URL ownership. 429 means rate limited.", file=sys.stderr)
        return 1

    print("Note: API acceptance does not mean the URLs are indexed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
