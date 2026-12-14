
// DT COLLECTION — PRIVATE DESIGN LIBRARY

import {
    getDesign,
    createGarment,
    loadDesign
} from "./atelier.js";

async function api(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Error de conexión");
    }

    return data;
}

export async function saveCurrentDesign() {
    const status = document.querySelector("#atelierStatus");
    const button = document.querySelector("#saveDesign");

    button.disabled = true;

    try {
        await api("/api/designs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(getDesign())
        });

        status.textContent = "Diseño guardado en tu colección.";
        await renderCollection();

    } catch (error) {
        status.textContent = error.message;
    } finally {
        button.disabled = false;
    }
}

function createCard(design) {
    const card = document.createElement("article");
    card.className = "collection-card";

    const preview = document.createElement("div");
    preview.innerHTML = createGarment(design);

    const name = document.createElement("h3");
    name.textContent = design.name;

    const details = document.createElement("p");
    details.textContent =
        `${design.garment} · ${design.fabric} · ${design.cut}`;

    const actions = document.createElement("div");
    actions.className = "action-row";

    const edit = document.createElement("button");
    edit.textContent = "Editar";

    edit.addEventListener("click", () => {
        loadDesign(design);
    });

    const remove = document.createElement("button");
    remove.textContent = "Eliminar";

    remove.addEventListener("click", async () => {
        if (!confirm("¿Eliminar este diseño de tu colección?")) {
            return;
        }

        try {
            await api(`/api/designs/${design.id}`, {
                method: "DELETE"
            });

            await renderCollection();

        } catch (error) {
            document.querySelector("#collectionStatus")
                .textContent = error.message;
        }
    });

    actions.append(edit, remove);
    card.append(preview, name, details, actions);

    return card;
}

export async function renderCollection() {
    const grid = document.querySelector("#collectionGrid");
    const status = document.querySelector("#collectionStatus");

    try {
        const designs = await api("/api/designs");

        grid.replaceChildren();

        if (!designs.length) {
            status.textContent =
                "Tu colección espera su primera creación.";
            return;
        }

        status.textContent =
            `${designs.length} diseño(s) en tu colección.`;

        for (const design of designs) {
            grid.append(createCard(design));
        }

    } catch (error) {
        status.textContent = error.message;
    }
}
