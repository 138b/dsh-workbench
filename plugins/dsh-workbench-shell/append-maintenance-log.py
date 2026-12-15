#!/usr/bin/env python3
"""Append one structured maintenance log through the Workbench Host RPC.

The Workbench 3-zone maintenance log is written by the maintainer at the end
of a maintenance, not from the read-only UI. This helper signs the same
browser-session cookie used by the local DSH web carrier and POSTs to the
owner-only `/workbench-shell/maintenance/log/append` RPC.

Example:
  python3 append-maintenance-log.py \
    --matter "控制台维护 3 区 UI" \
    --result "完成" \
    --impact "仅 Mac 本机" \
    --details "实现维护日志、绑定和 4 区解析"
"""

import argparse
import base64
import hashlib
import hmac
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
import uuid
from urllib.parse import urlparse


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--zone", choices=["mac", "windows", "cloud"],
                        help="Terminal zone; omitted means the Host's currentZone")
    parser.add_argument("--id", dest="entry_id",
                        help="Optional idempotency id; retries with the same id do not append twice")
    parser.add_argument("--matter", required=True, help="Maintenance matter / task")
    parser.add_argument("--result", required=True, help="Result")
    parser.add_argument("--impact", default="", help="Impact / scope (may be empty)")
    parser.add_argument("--details", default="", help="Details")
    args = parser.parse_args()

    base = os.environ.get("DSH_WEB_URL") or "http://127.0.0.1:57737"
    base = base.rstrip("/")
    authority = urlparse(base).netloc
    home = os.environ.get("DSH_HOME") or os.path.expanduser("~/.dsh")
    credentials = os.path.join(home, ".credentials.yaml")

    secret_b64 = subprocess.check_output(
        [
            "ruby", "-ryaml", "-e",
            "d=YAML.load_file(ARGV[0]); print d['records']['client-connection/browser-session']['payload']['secret']",
            credentials,
        ],
        text=True,
    )
    secret = base64.urlsafe_b64decode(secret_b64 + "=" * (-len(secret_b64) % 4))
    now = int(time.time() * 1000)
    nonce = base64.urlsafe_b64encode(os.urandom(16)).decode().rstrip("=")
    payload = {
        "version": 1,
        "deviceKind": "browser",
        "nonce": nonce,
        "authority": authority,
        "issuedAt": now,
        "expiresAt": now + 3600_000,
    }
    body = base64.urlsafe_b64encode(
        json.dumps(payload, separators=(",", ":")).encode()
    ).decode().rstrip("=")
    signature = base64.urlsafe_b64encode(
        hmac.new(secret, body.encode(), hashlib.sha256).digest()
    ).decode().rstrip("=")
    cookie_name = "dsh-auth-" + base64.urlsafe_b64encode(
        hashlib.sha256(authority.encode()).digest()
    ).decode().rstrip("=")
    cookie = f"{cookie_name}=v1.{body}.{signature}"

    entry = {
        "matter": args.matter,
        "result": args.result,
        "impact": args.impact,
        "details": args.details,
    }
    if args.zone:
        entry["zone"] = args.zone
    if args.entry_id:
        entry["id"] = args.entry_id

    envelope = {
        "type": "client-request",
        "rpcId": str(uuid.uuid4()),
        "method": "maintenance/log/append",
        "payload": entry,
    }
    request = urllib.request.Request(
        base + "/workbench-shell/maintenance/log/append",
        data=json.dumps(envelope).encode(),
        headers={
            "content-type": "application/json",
            "cookie": cookie,
            "origin": base,
            "referer": base + "/",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            data = json.load(response)
    except urllib.error.HTTPError as error:
        print(error.read().decode(errors="replace"), file=sys.stderr)
        raise SystemExit(1)
    result = data.get("result") if isinstance(data, dict) else None
    if not isinstance(result, dict) or result.get("ok") is not True:
        print(json.dumps(data, ensure_ascii=False, indent=2), file=sys.stderr)
        raise SystemExit(1)
    print(json.dumps(result.get("value"), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
