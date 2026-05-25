from http.server import SimpleHTTPRequestHandler, HTTPServer

PORT = 8000
Handler = SimpleHTTPRequestHandler

if __name__ == "__main__":
    with HTTPServer(("", PORT), Handler) as httpd:
        print(f"Serving at http://localhost:{PORT}")
        httpd.serve_forever()
