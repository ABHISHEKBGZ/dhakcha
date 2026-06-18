import http.server
import socketserver
import json
import os
import csv
from datetime import datetime

PORT = 8082
CSV_FILE = 'data.csv'

# Ensure CSV file is initialized with proper headers
if not os.path.exists(CSV_FILE):
    with open(CSV_FILE, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Timestamp', 'UserSession', 'EventType', 'Target', 'Details', 'SummaryDescription'])

class TelemetryLoggingHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/log':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                
                user = data.get('user', 'Anonymous')
                event_type = data.get('eventType', 'UNKNOWN')
                target = data.get('target', 'N/A')
                details = data.get('details', '')
                summary = data.get('summary', '')

                # Write log row to data.csv
                with open(CSV_FILE, 'a', newline='', encoding='utf-8') as f:
                    writer = csv.writer(f)
                    writer.writerow([timestamp, user, event_type, target, details, summary])

                # Send response
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'logged'}).encode('utf-8'))
                print(f"[Telemetry Logged] Event: {event_type} | User: {user} | Target: {target}")
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'text/plain')
                self.end_headers()
                self.wfile.write(f"Error parsing log payload: {str(e)}".encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

    def do_OPTIONS(self):
        # Handle CORS preflight for development ease
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

# Start socket server serving on all interfaces
if __name__ == '__main__':
    # Force python to flush output immediately
    import sys
    sys.stdout.reconfigure(line_buffering=True)
    
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), TelemetryLoggingHandler) as httpd:
        print(f"🚀 Telemetry Server successfully started on port {PORT}")
        print(f"📄 Logging human-readable entries directly into: {os.path.abspath(CSV_FILE)}")
        httpd.serve_forever()
