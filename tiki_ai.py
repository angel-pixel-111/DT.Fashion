
# TIKI AI — PERSONAL FASHION ADVISOR

import hashlib

STYLES = {
    "Old Money": {
        "description": "Elegancia discreta y atemporal.",
        "colors": ["#E8DFCD", "#26352D", "#182B45", "#A58B67"],
        "fabric": "Cachemira",
        "accessory": "Reloj clásico y bolso estructurado."
    },

    "Minimalista": {
        "description": "Siluetas limpias y detalles precisos.",
        "colors": ["#171614", "#F5F1E9", "#A8A29A"],
        "fabric": "Lino",
        "accessory": "Joyería geométrica discreta."
    },

    "Romántico": {
        "description": "Texturas delicadas y movimiento suave.",
        "colors": ["#D3A5AC", "#F3E5DD", "#541F2B"],
        "fabric": "Seda",
        "accessory": "Pendientes delicados y bolso pequeño."
    },

    "Clásico": {
        "description": "Proporciones equilibradas y elegancia tradicional.",
        "colors": ["#171614", "#C4AE89", "#F5F1E9"],
        "fabric": "Algodón",
        "accessory": "Cinturón fino y zapatos clásicos."
    },

    "Moderno": {
        "description": "Contrastes definidos y cortes contemporáneos.",
        "colors": ["#541F2B", "#232B35", "#B49A70"],
        "fabric": "Satén",
        "accessory": "Bolso geométrico y accesorios metálicos."
    }
}

OCCASIONS = {
    "Ejecutiva": [
        "Saco estructurado, blusa marfil y pantalón recto.",
        "Falda midi, blusa de cuello alto y blazer.",
        "Traje monocromático con accesorios discretos."
    ],

    "Gala": [
        "Vestido largo con caída fluida y pendientes elegantes.",
        "Vestido de satén con cintura definida.",
        "Vestido de noche con escote asimétrico."
    ],

    "Casual": [
        "Pantalón recto de lino y blusa ligera.",
        "Falda midi con camisa de algodón.",
        "Pantalón amplio y suéter ligero."
    ],

    "Pasarela": [
        "Vestido escultórico con falda de gran volumen.",
        "Conjunto asimétrico con contrastes de textura.",
        "Saco oversize y pantalón de cintura alta."
    ],

    "Cena elegante": [
        "Vestido midi y accesorios dorados discretos.",
        "Blusa de seda y pantalón negro de corte recto.",
        "Falda satinada y saco entallado."
    ]
}


def recommend_style(name, occasion, preference):
    if not isinstance(name, str):
        raise ValueError("Nombre inválido.")

    name = name.strip()[:60]

    if not name:
        raise ValueError("Escribe tu nombre.")

    if not isinstance(occasion, str) or occasion not in OCCASIONS:
        occasion = "Ejecutiva"

    seed = int(
        hashlib.sha256(name.casefold().encode()).hexdigest()[:12],
        16
    )

    if isinstance(preference, str) and preference in STYLES:
        style_name = preference
    else:
        names = list(STYLES)
        style_name = names[seed % len(names)]

    style = STYLES[style_name]
    outfits = OCCASIONS[occasion]
    outfit = outfits[seed % len(outfits)]

    return {
        "name": name,
        "style": style_name,
        "occasion": occasion,
        "description": style["description"],
        "colors": style["colors"],
        "fabric": style["fabric"],
        "outfit": outfit,
        "accessory": style["accessory"],
        "message": (
            f"{name}, esta es una propuesta creativa "
            "pensada para tus preferencias y ocasión."
        )
    }
