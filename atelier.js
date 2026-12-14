
// DT ATELIER — CLOTHING DESIGN ENGINE

let svgCounter = 0;

export function getDesign() {
    return {
        name: document.querySelector("#designName").value.trim()
            || "Diseño sin título",
        garment: document.querySelector("#garment").value,
        color: document.querySelector("#garmentColor").value,
        fabric: document.querySelector("#fabric").value,
        length: document.querySelector("#length").value,
        cut: document.querySelector("#cut").value,
        pattern: document.querySelector("#pattern").value
    };
}

export function createGarment(design) {
    const uid = `dt${++svgCounter}`;

    const color = /^#[0-9a-f]{6}$/i.test(design.color)
        ? design.color
        : "#541f2b";

    const length = {
        "Corto": 215,
        "Midi": 290,
        "Largo": 365
    }[design.length] || 290;

    const width = {
        "Ajustado": 58,
        "Clásico": 82,
        "Amplio": 115
    }[design.cut] || 82;

    const shine = {
        "Seda": .30,
        "Satén": .45,
        "Terciopelo": .12,
        "Lino": .07,
        "Algodón": .08,
        "Cachemira": .13
    }[design.fabric] || .15;

    let pattern = "";

    if (design.pattern === "Rayas") {
        pattern = `
            <path d="M4 0 V16"
                stroke="#fff" stroke-width="1.5"
                opacity=".24"/>
        `;
    }

    if (design.pattern === "Cuadros") {
        pattern = `
            <path d="M0 8 H16 M8 0 V16"
                stroke="#fff" stroke-width="1"
                opacity=".25"/>
        `;
    }

    let clothing = "";

    const blouse = `
        M128 67 L145 59 Q160 80 175 59
        L192 67 L207 126 L185 132
        L181 112 L187 171
        Q160 180 133 171 L139 112
        L135 132 L113 126 Z
    `;

    const trousers = `
        M132 151 L188 151 Q198 181 198 218
        L207 352 L166 352 L160 220
        L154 352 L113 352 L122 218
        Q122 181 132 151 Z
    `;

    if (design.garment === "Vestido") {
        clothing = `
            <path d="
                M130 65 L145 59 Q160 86 175 59
                L190 65 L183 105
                Q177 128 175 145
                Q195 185 ${160 + width} ${length}
                Q160 ${length + 18} ${160 - width} ${length}
                Q125 185 145 145
                Q143 128 137 105 Z
            " fill="url(#${uid}fabric)"/>

            <path d="M145 145 Q160 152 175 145"
                stroke="#d7bd88" stroke-width="3"
                fill="none"/>

            <path d="
                M145 155 Q130 220 ${160-width/2} ${length}
                M160 155 V${length}
                M175 155 Q190 220 ${160+width/2} ${length}
            " stroke="#fff" opacity=".13"
                fill="none"/>
        `;
    }

    else if (design.garment === "Falda") {
        clothing = `
            <path d="${blouse}" fill="#f4ede3"/>
            <path d="
                M132 146 Q160 151 188 146
                L${160 + width} ${length}
                Q160 ${length + 16} ${160 - width} ${length}
                Z
            " fill="url(#${uid}fabric)"/>
            <path d="M132 146 Q160 151 188 146"
                stroke="#c2a476" stroke-width="4" fill="none"/>
        `;
    }

    else if (design.garment === "Blusa") {
        clothing = `
            <path d="${trousers}" fill="#262524"/>
            <path d="${blouse}" fill="url(#${uid}fabric)"/>
            <path d="M160 80 V170" stroke="#fff" opacity=".4"/>
            ${[94, 110, 126, 142, 158].map(y =>
                `<circle cx="164" cy="${y}" r="2.5" fill="#d7bd88"/>`
            ).join("")}
        `;
    }

    else if (design.garment === "Pantalón") {
        const leg = design.cut === "Amplio" ? 65
            : design.cut === "Ajustado" ? 28 : 43;

        const bottom = design.length === "Corto" ? 220
            : design.length === "Midi" ? 305 : 365;

        clothing = `
            <path d="${blouse}" fill="#f4ede3"/>
            <path d="
                M132 151 L188 151
                L${164 + leg} ${bottom}
                L166 ${bottom} L160 220
                L154 ${bottom} L${156 - leg} ${bottom}
                Z
            " fill="url(#${uid}fabric)"/>
            <path d="M132 154 H188"
                stroke="#d7bd88" stroke-width="4"/>
        `;
    }

    else if (design.garment === "Saco") {
        const shoulder = design.cut === "Amplio" ? 14
            : design.cut === "Ajustado" ? -5 : 0;

        const hem = design.length === "Corto" ? 155
            : design.length === "Midi" ? 190 : 230;

        clothing = `
            <path d="${trousers}" fill="#2d2b28"/>
            <path d="
                M145 59 L${120-shoulder} 68
                L${98-shoulder} 170 L119 175
                L132 112 L125 ${hem}
                L195 ${hem} L188 112 L201 175
                L${222+shoulder} 170 L${200+shoulder} 68
                L175 59 L160 92 Z
            " fill="url(#${uid}fabric)"/>

            <path d="M145 59 L138 100 L151 112
                L145 124 L160 153 L175 124
                L169 112 L182 100 L175 59
                L160 92 Z" fill="#fff" opacity=".18"/>

            <path d="M160 153 V${hem}"
                stroke="#171614" opacity=".6"/>
            <circle cx="166" cy="158" r="3" fill="#d7bd88"/>
        `;
    }

    return `
        <svg xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 320 410">

            <defs>
                <linearGradient id="${uid}shine">
                    <stop offset="0%" stop-color="#000" stop-opacity=".18"/>
                    <stop offset="42%" stop-color="#fff" stop-opacity="${shine}"/>
                    <stop offset="100%" stop-color="#000" stop-opacity=".25"/>
                </linearGradient>

                <pattern id="${uid}fabric"
                    width="16" height="16"
                    patternUnits="userSpaceOnUse">
                    <rect width="16" height="16" fill="${color}"/>
                    ${pattern}
                </pattern>

                <clipPath id="${uid}clip">
                    <rect x="0" y="0" width="320" height="410"/>
                </clipPath>
            </defs>

            <ellipse cx="160" cy="392" rx="80" ry="8"
                fill="#000" opacity=".08"/>

            <g clip-path="url(#${uid}clip)">
                <path d="
                    M150 37 H170 L173 59
                    Q194 63 201 79
                    L184 145 L190 204
                    L174 365 H163 L160 220
                    L157 365 H146 L130 204
                    L136 145 L119 79
                    Q126 63 147 59 Z
                " fill="#cdbba7"/>

                <path d="
                    M123 78 L108 125 L102 182
                    M197 78 L212 125 L218 182
                " stroke="#cdbba7" stroke-width="13"
                    stroke-linecap="round" fill="none"/>

                ${clothing}

                <g opacity=".65" style="mix-blend-mode:soft-light">
                    <rect x="143" y="77" width="34" height="66"
                        fill="url(#${uid}shine)" rx="10"/>
                </g>
            </g>

            <path d="M160 366 V389 M130 389 H190"
                stroke="#867561" stroke-width="3"
                stroke-linecap="round"/>
        </svg>
    `;
}

export function renderAtelier() {
    const design = getDesign();

    document.querySelector("#garmentPreview").innerHTML =
        createGarment(design);

    document.querySelector("#designCaption").textContent =
        `${design.garment} / ${design.fabric} / ${design.cut}`;
}

export function loadDesign(design) {
    const fields = {
        designName: "name",
        garment: "garment",
        garmentColor: "color",
        fabric: "fabric",
        length: "length",
        cut: "cut",
        pattern: "pattern"
    };

    for (const [id, field] of Object.entries(fields)) {
        document.getElementById(id).value = design[field];
    }

    renderAtelier();

    document.querySelector("#atelier").scrollIntoView({
        behavior: "smooth"
    });
}

export function exportDesign() {
    const design = getDesign();

    const blob = new Blob(
        [createGarment(design)],
        { type: "image/svg+xml;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "DT-" + design.name.replace(
        /[^a-z0-9_-]/gi, "-"
    ) + ".svg";

    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
