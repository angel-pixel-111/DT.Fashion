
// DT FASHION 1.0 — MAIN SYSTEM
// Created by Rubi Fernanda

import {
    renderAtelier,
    exportDesign
} from "./atelier.js";

import {
    initRunway,
    startRunway,
    previewRunway
} from "./runway.js";

import {
    renderCollection,
    saveCurrentDesign
} from "./collection.js";

import {
    initMaterials
} from "./materials.js";

import {
    toggleMusic
} from "./audio.js";

function createText(tag, text, className = "") {
    const element = document.createElement(tag);

    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}

function renderRecommendation(data) {
    const result = document.querySelector("#aiResult");

    result.replaceChildren();

    result.append(
        createText(
            "span",
            "TIKI / YOUR PERSONAL STYLE",
            "eyebrow"
        ),

        createText("h3", data.style),

        createText("p", data.message),

        createText("p", data.description),

        createText("strong", "Tu conjunto recomendado"),

        createText("p", data.outfit),

        createText("strong", "Material sugerido"),

        createText("p", data.fabric),

        createText("strong", "Accesorios"),

        createText("p", data.accessory),

        createText("strong", "Paleta personal")
    );

    const palette = document.createElement("div");
    palette.className = "palette";

    for (const color of data.colors) {
        const swatch = document.createElement("button");

        swatch.className = "swatch";
        swatch.style.background = color;
        swatch.title = color;
        swatch.setAttribute(
            "aria-label",
            `Aplicar color ${color} al diseñador`
        );

        swatch.addEventListener("click", () => {
            document.querySelector("#garmentColor").value = color;

            document.querySelector("#fabric").value = data.fabric;

            renderAtelier();

            document.querySelector("#atelier").scrollIntoView({
                behavior: "smooth"
            });
        });

        palette.append(swatch);
    }

    result.append(palette);
}

async function generateStyle(event) {
    event.preventDefault();

    const result = document.querySelector("#aiResult");
    const button = event.currentTarget.querySelector(
        "button[type='submit']"
    );

    button.disabled = true;
    result.textContent = "Preparando tu propuesta de estilo...";

    try {
        const response = await fetch("/api/style", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: document.querySelector("#personName").value,
                occasion: document.querySelector("#occasion").value,
                preference: document.querySelector("#preference").value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Error de conexión");
        }

        renderRecommendation(data);

    } catch (error) {
        result.textContent = error.message;

    } finally {
        button.disabled = false;
    }
}

function init() {
    console.log(
        "%cDT FASHION 1.0",
        "color:#b49a70;font-size:25px;font-family:Georgia"
    );

    console.log("Designed by Rubi Fernanda");

    const atelierFields = [
        "garment",
        "garmentColor",
        "fabric",
        "length",
        "cut",
        "pattern"
    ];

    for (const id of atelierFields) {
        document.getElementById(id)
            .addEventListener("input", renderAtelier);
    }

    document.querySelector("#saveDesign")
        .addEventListener("click", saveCurrentDesign);

    document.querySelector("#exportDesign")
        .addEventListener("click", exportDesign);

    document.querySelector("#musicToggle")
        .addEventListener("click", toggleMusic);

    document.querySelector("#advisorForm")
        .addEventListener("submit", generateStyle);

    document.querySelector("#showRunway")
        .addEventListener("click", () => {
            previewRunway();
            startRunway();

            document.querySelector("#runway")
                .scrollIntoView({ behavior: "smooth" });
        });

    renderAtelier();
    renderCollection();
    initMaterials();
    initRunway();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
