from flask import Flask, Response, request, jsonify
import json, time

app = Flask(__name__)
messages = []

@app.route("/send")
def send_message():
    username = request.args.get("username", "Anon")
    text = request.args.get("text", "")
    if text:
        messages.append({"username": username, "text": text})
    return jsonify({"status": "ok"})

@app.route("/messages")
def get_messages():
    last_index = int(request.args.get("last_index", 0))
    new_msgs = messages[last_index:]
    return jsonify({
        "messages": new_msgs,
        "last_index": last_index + len(new_msgs)
    })
@app.route("/")
def root():
    return jsonify({"status": "XChatty Flask Server is running!"})
