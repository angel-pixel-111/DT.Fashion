
# DT FASHION 1.0
# Diseñando con Tiki — Rubi Fernanda

import os
from pathlib import Path
from flask import Flask, jsonify, request, send_from_directory, session

from tiki_ai import recommend_style
from fashion import init_db, save_design, get_designs, delete_design

BASE = Path(__file__).resolve().parent

app = Flask(__name__, static_folder=None)

app.secret_key = os.environ.get("DT_SECRET_KEY") or os.urandom(32)
app.config["MAX_CONTENT_LENGTH"] = 32 * 1024
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"

PUBLIC_FILES = {
    "style.css",
    "main.js",
    "atelier.js",
    "runway.js",
    "collection.js",
    "materials.js",
    "audio.js",
    "fabric.glsl",
    "lighting.glsl",
    "runway.glsl",
    "dressing.js",
    "dressing.css"
}

init_db()


def get_owner():
    if "owner" not in session:
        session["owner"] = os.urandom(24).hex()
    return session["owner"]


@app.get("/")
def home():
    get_owner()
    return send_from_directory(BASE, "index.html")


@app.get("/<filename>")
def public_file(filename):
    if filename not in PUBLIC_FILES:
        return jsonify({"error": "Archivo no encontrado"}), 404

    return send_from_directory(BASE, filename)


@app.post("/api/style")
def style():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Datos inválidos"}), 400

    try:
        result = recommend_style(
            data.get("name", ""),
            data.get("occasion", "Ejecutiva"),
            data.get("preference", "Sorpréndeme")
        )
        return jsonify(result)

    except ValueError as error:
        return jsonify({"error": str(error)}), 400


@app.get("/api/designs")
def designs():
    return jsonify(get_designs(get_owner()))


@app.post("/api/designs")
def create_design():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Datos inválidos"}), 400

    try:
        design = save_design(get_owner(), data)
        return jsonify(design), 201

    except ValueError as error:
        return jsonify({"error": str(error)}), 400


@app.delete("/api/designs/<int:design_id>")
def remove_design(design_id):
    removed = delete_design(get_owner(), design_id)

    if not removed:
        return jsonify({"error": "Diseño no encontrado"}), 404

    return jsonify({"success": True})


if __name__ == "__main__":
    print("=" * 50)
    print("DT FASHION 1.0 — THE FIRST COLLECTION")
    print("Diseñando con Tiki")
    print("By Rubi Fernanda")
    print("http://127.0.0.1:8000")
    print("=" * 50)

    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 8000)),
        debug=False
    )
