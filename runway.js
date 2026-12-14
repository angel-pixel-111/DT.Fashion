
// DT RUNWAY — VIRTUAL FASHION SHOW

import { createGarment, getDesign } from "./atelier.js";
import { createShaderEngine } from "./materials.js";

let runwayEngine = null;

export function previewRunway() {
    document.querySelector("#runwayModel").innerHTML =
        createGarment(getDesign());
}

export function startRunway() {
    const model = document.querySelector("#runwayModel");

    if (model.classList.contains("paused")) {
        model.classList.remove("paused");
    } else {
        previewRunway();
        model.classList.add("walking");
    }

    runwayEngine?.resume();
}

export function stopRunway() {
    document.querySelector("#runwayModel")
        .classList.add("paused");

    runwayEngine?.pause();
}

export async function initRunway() {
    previewRunway();

    try {
        const response = await fetch("/runway.glsl");

        if (!response.ok) {
            throw new Error("Shader no disponible");
        }

        const shader = await response.text();

        runwayEngine = createShaderEngine(
            document.querySelector("#runwayCanvas"),
            shader,
            () => ({
                material: 0,
                light: 1
            })
        );

        runwayEngine.pause();

    } catch (error) {
        console.warn("Runway: usando iluminación CSS.", error);
    }

    document.querySelector("#startRunway")
        .addEventListener("click", startRunway);

    document.querySelector("#stopRunway")
        .addEventListener("click", stopRunway);
}
