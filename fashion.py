
# DT — FASHION DATABASE ENGINE

import sqlite3
import re
from pathlib import Path

BASE = Path(__file__).resolve().parent
DATABASE = BASE / "dt_fashion.db"

ALLOWED = {
    "garment": ["Vestido", "Falda", "Blusa", "Pantalón", "Saco"],
    "fabric": ["Seda", "Satén", "Lino", "Terciopelo", "Algodón", "Cachemira"],
    "length": ["Corto", "Midi", "Largo"],
    "cut": ["Clásico", "Ajustado", "Amplio"],
    "pattern": ["Liso", "Rayas", "Cuadros"]
}


def connect():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    with connect() as db:
        schema = (BASE / "database.sql").read_text(
            encoding="utf-8"
        )
        db.executescript(schema)


def validate_design(data):
    result = {}

    for field, options in ALLOWED.items():
        value = data.get(field)

        if value not in options:
            raise ValueError(f"Valor inválido: {field}")

        result[field] = value

    color = data.get("color", "#541f2b")

    if not isinstance(color, str):
        raise ValueError("Color inválido.")

    if not re.fullmatch(r"#[0-9a-fA-F]{6}", color):
        raise ValueError("Color inválido.")

    result["color"] = color

    name = data.get("name", "Diseño sin título")

    if not isinstance(name, str):
        raise ValueError("Nombre inválido.")

    result["name"] = name.strip()[:60] or "Diseño sin título"

    return result


def save_design(owner, data):
    design = validate_design(data)

    with connect() as db:
        cursor = db.execute(
            """
            INSERT INTO designs (
                owner, name, garment, color, fabric,
                length, cut, pattern
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                owner,
                design["name"],
                design["garment"],
                design["color"],
                design["fabric"],
                design["length"],
                design["cut"],
                design["pattern"]
            )
        )

        design["id"] = cursor.lastrowid

    return design


def get_designs(owner):
    with connect() as db:
        rows = db.execute(
            """
            SELECT id, name, garment, color, fabric,
                   length, cut, pattern, created_at
            FROM designs
            WHERE owner = ?
            ORDER BY id DESC
            """,
            (owner,)
        ).fetchall()

    return [dict(row) for row in rows]


def delete_design(owner, design_id):
    with connect() as db:
        cursor = db.execute(
            "DELETE FROM designs WHERE id = ? AND owner = ?",
            (design_id, owner)
        )

        return cursor.rowcount > 0
