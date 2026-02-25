from flask import Flask, jsonify, request
import threading
import time
from backend import start_packet_capture, analyze_packets, get_blacklist, store_packet_data

app = Flask(__name__)

# Store the status of packet capture in memory (for simplicity)
capture_in_progress = False

# Route to start packet capture
@app.route('/start_capture', methods=['POST'])
def start_capture():
    global capture_in_progress
    if not capture_in_progress:
        capture_in_progress = True
        # Run packet capture in a separate thread to avoid blocking the server
        capture_thread = threading.Thread(target=start_packet_capture)
        capture_thread.start()
        return jsonify({'message': 'Capture started'})
    else:
        return jsonify({'message': 'Capture is already in progress'}), 400

# Route to analyze packets
@app.route('/analyze_packets', methods=['POST'])
def analyze():
    analyze_packets()  # Your analysis function (from main code)
    return jsonify({'message': 'Packet analysis completed'})

# Route to get the blacklist of IPs
@app.route('/get_blacklist', methods=['GET'])
def get_blacklist_data():
    # Fetch blacklisted IPs from the database or memory
    blacklist_data = get_blacklist()
    return jsonify({'blacklist': blacklist_data})

# Function to fetch captured packet data (for display purposes, if needed)
@app.route('/get_captured_packets', methods=['GET'])
def get_captured_packets():
    # You may want to return a list of captured packets or a summary
    captured_packets_summary = get_packet_summary()  # type: ignore # Create this function as needed
    return jsonify({'captured_packets': captured_packets_summary})
if __name__ == "__main__":
    app.run(debug=True)
