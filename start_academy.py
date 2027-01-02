#!/usr/bin/env python3
"""Launches the Cybersecurity Learning Academy on localhost:8765 for offline/local study."""
import http.server
import os
import socketserver
import webbrowser

os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 8765

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    url = f"http://127.0.0.1:{PORT}/index.html"
    print(f"\n🛡️  Cybersecurity Learning Academy running at:\n    {url}\n    (Press Ctrl+C to stop)\n")
    webbrowser.open(url)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped local academy server.")
