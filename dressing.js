
// ==================================================
// DT FASHION 2.0 — VIRTUAL COUTURE
// DT DRESSING ROOM
// Created by Rubi Fernanda
// ==================================================

// 01. MODELOS Y CONFIGURACIÓN

const models = {
    Isabella: {
        skin: "#e4b89c",
        hair: "#382419",
        eyes: "#65513c"
    },
    Victoria: {
        skin: "#bd8966",
        hair: "#211b18",
        eyes: "#34261d"
    },
    Naomi: {
        skin: "#87563f",
        hair: "#211817",
        eyes: "#392923"
    }
};

const state = {
    model: "Isabella",
    skin: "#e4b89c",
    hairColor: "#382419",
    hairstyle: "Ondulado",
    top: "Blusa elegante",
    bottom: "Pantalón ejecutivo",
    dress: "Sin vestido",
    jacket: "Sin saco",
    shoes: "Tacones",
    accessory: "Bolso",
    topColor: "#f1e7d6",
    bottomColor: "#252525",
    dressColor: "#541f2b",
    jacketColor: "#b7a18a",
    shoeColor: "#252525",
    material: "Satén",
    pattern: "Liso",
    lighting: "Champán",
    zoom: 1
};

const options = {
    model: Object.keys(models),

    hairstyle: [
        "Largo liso",
        "Ondulado",
        "Bob corto",
        "Recogido",
        "Cola de caballo"
    ],

    top: [
        "Blusa elegante",
        "Camisa ejecutiva",
        "Cuello alto",
        "Blusa satinada"
    ],

    bottom: [
        "Pantalón ejecutivo",
        "Pantalón amplio",
        "Falda midi",
        "Falda lápiz"
    ],

    dress: [
        "Sin vestido",
        "Vestido de gala",
        "Vestido ejecutivo",
        "Vestido midi",
        "Vestido asimétrico"
    ],

    jacket: [
        "Sin saco",
        "Blazer clásico",
        "Blazer oversize"
    ],

    shoes: [
        "Tacones",
        "Botines",
        "Zapatos planos"
    ],

    accessory: [
        "Sin accesorios",
        "Bolso",
        "Collar",
        "Cinturón",
        "Conjunto completo"
    ],

    material: [
        "Satén",
        "Seda",
        "Terciopelo",
        "Lino",
        "Algodón"
    ],

    pattern: [
        "Liso",
        "Rayas",
        "Cuadros"
    ],

    lighting: [
        "Champán",
        "Natural",
        "Pasarela"
    ]
};

// 02. CREACIÓN DE CONTROLES

function selectControl(label, key) {
    return `
        <label class="dt-field">
            <span>${label}</span>
            <select data-dt-key="${key}">
                ${options[key].map(option => `
                    <option
                        ${state[key] === option ? "selected" : ""}
                    >${option}</option>
                `).join("")}
            </select>
        </label>
    `;
}

function colorControl(label, key) {
    return `
        <label class="dt-field dt-color-field">
            <span>${label}</span>
            <input type="color"
                data-dt-key="${key}"
                value="${state[key]}">
        </label>
    `;
}

// 03. CREACIÓN DE LA SECCIÓN

function mountDressingRoom() {

    if (document.querySelector("#dressing-room")) return;

    const section = document.createElement("section");

    section.id = "dressing-room";
    section.className = "dt-dressing";

    section.innerHTML = `
        <p class="eyebrow">DT 2.0 / VIRTUAL COUTURE</p>

        <h2>DT Dressing Room</h2>

        <p>
            Descubre, combina y transforma tu estilo.
            Un vestidor virtual diseñado por Rubi Fernanda.
        </p>

        <div class="dt-dressing-layout">

            <div class="dt-fitting-stage" id="dtStage">

                <div class="dt-stage-brand">DT</div>

                <div class="dt-stage-subtitle">
                    PRIVATE FASHION STUDIO
                </div>

                <div class="dt-mirror"></div>

                <div class="dt-stage-floor"></div>

                <div id="dtVirtualModel"></div>

                <div class="dt-model-label" id="dtModelLabel">
                    ISABELLA / DT COLLECTION
                </div>

                <div class="dt-camera-controls">
                    <button id="dtZoomOut">−</button>
                    <button id="dtZoomReset">Vista completa</button>
                    <button id="dtZoomIn">+</button>
                </div>

            </div>

            <div class="dt-wardrobe">

                <p class="eyebrow">PERSONAL STYLING</p>
                <h3>Tu modelo</h3>

                <details open>
                    <summary>01 — Apariencia</summary>
                    <div class="dt-field-grid">
                        ${selectControl("Modelo", "model")}
                        ${colorControl("Tono de piel", "skin")}
                        ${selectControl("Peinado", "hairstyle")}
                        ${colorControl("Color de cabello", "hairColor")}
                    </div>
                </details>

                <details open>
                    <summary>02 — Vestuario</summary>
                    <div class="dt-field-grid">
                        ${selectControl("Blusa", "top")}
                        ${colorControl("Color de blusa", "topColor")}
                        ${selectControl("Falda o pantalón", "bottom")}
                        ${colorControl("Color inferior", "bottomColor")}
                        ${selectControl("Vestido", "dress")}
                        ${colorControl("Color de vestido", "dressColor")}
                        ${selectControl("Saco", "jacket")}
                        ${colorControl("Color de saco", "jacketColor")}
                    </div>
                </details>

                <details>
                    <summary>03 — Accesorios</summary>
                    <div class="dt-field-grid">
                        ${selectControl("Calzado", "shoes")}
                        ${colorControl("Color de calzado", "shoeColor")}
                        ${selectControl("Accesorios", "accessory")}
                    </div>
                </details>

                <details>
                    <summary>04 — Materiales e iluminación</summary>
                    <div class="dt-field-grid">
                        ${selectControl("Material", "material")}
                        ${selectControl("Estampado", "pattern")}
                        ${selectControl("Iluminación", "lighting")}
                    </div>
                </details>

                <div class="dt-look-buttons">
                    <button id="dtExecutive">
                        Executive
                    </button>

                    <button id="dtGala">
                        Haute Couture
                    </button>

                    <button id="dtRandom">
                        Sorpréndeme
                    </button>

                    <button class="primary" id="dtDownload">
                        Exportar conjunto
                    </button>
                </div>

                <p id="dtLookStatus" role="status"></p>

            </div>

        </div>
    `;

    const runway = document.querySelector("#runway");

    if (runway) {
        runway.before(section);
    } else {
        document.querySelector("main").append(section);
    }

    const nav = document.querySelector("nav");

    if (nav) {
        const link = document.createElement("a");
        link.href = "#dressing-room";
        link.textContent = "Vestidor";
        nav.append(link);
    }

    bindControls();
    renderModel();
}

// 04. MOTOR DE CABELLO

function createHair(back = false) {

    const fill = "url(#dtHairGradient)";

    const hairstyles = {
        "Largo liso": {
            back: `
                M164 75 Q200 24 236 75
                Q250 118 246 181
                L248 260 Q220 276 200 254
                Q173 275 148 260
                L155 175 Q148 115 164 75 Z
            `,
            front: `
                M162 98 Q151 65 183 49
                Q222 36 241 74
                L245 152 L228 153
                L227 101 Q205 85 195 63
                Q179 99 164 111 Z
            `
        },

        "Ondulado": {
            back: `
                M161 65 Q200 30 239 65
                Q255 105 242 143
                Q267 175 243 204
                Q265 240 241 269
                Q219 284 200 260
                Q174 283 151 264
                Q129 236 153 204
                Q132 169 156 140
                Q142 100 161 65 Z
            `,
            front: `
                M158 110 Q145 79 171 54
                Q211 28 238 64
                Q254 84 241 116
                Q230 84 208 73
                Q191 68 187 56
                Q180 88 158 110 Z
            `
        },

        "Bob corto": {
            back: `
                M158 77 Q200 30 242 77
                L248 155 Q200 188 152 155 Z
            `,
            front: `
                M158 110 Q146 62 182 49
                Q223 35 241 70 L244 145
                L230 147 L229 100
                Q205 83 191 61
                Q178 92 158 110 Z
            `
        },

        "Recogido": {
            back: `
                M173 51 C156 12 244 12 227 51
                Q255 79 231 115
                H168 Q145 79 173 51 Z
            `,
            front: `
                M160 104 Q148 70 176 51
                Q203 37 225 53
                Q251 69 240 102
                Q216 84 197 58
                Q180 85 160 104 Z
            `
        },

        "Cola de caballo": {
            back: `
                M168 64 Q200 35 231 63
                Q277 83 263 134
                Q251 176 282 222
                Q245 234 233 195
                Q225 166 237 125
                L224 109 H168 Z
            `,
            front: `
                M160 104 Q148 69 178 51
                Q206 39 230 57
                Q247 76 240 104
                Q212 86 196 57
                Q181 87 160 104 Z
            `
        }
    };

    const hair = hairstyles[state.hairstyle];

    return `
        <path d="${back ? hair.back : hair.front}"
            fill="${fill}"
            stroke="${state.hairColor}"
            stroke-width="1.2"/>
    `;
}

// 05. ROPA Y SILUETAS

function garment(path, gradient, extra = "") {
    return `
        <path d="${path}"
            fill="url(#${gradient})"
            stroke="#25201d"
            stroke-opacity=".25"
            stroke-width="1.1"/>
        ${state.pattern !== "Liso" ? `
            <path d="${path}"
                fill="url(#dtPattern)"
                opacity=".30"/>
        ` : ""}
        ${extra}
    `;
}

function createTop() {

    const shapes = {
        "Blusa elegante": `
            M179 161 L154 169
            Q139 176 132 199
            L143 275 L160 272
            L160 219 Q169 240 166 281
            Q200 290 234 281
            L231 219 L240 272 L257 275
            L268 199 Q261 176 246 169
            L221 161 Q200 188 179 161 Z
        `,

        "Camisa ejecutiva": `
            M179 161 L152 171
            L132 205 L143 292 L160 290
            L165 218 L168 282 H232
            L235 218 L240 290 L257 292
            L268 205 L248 171 L221 161
            L200 182 Z
        `,

        "Cuello alto": `
            M181 151 H219 V165
            L247 175 L263 209
            L250 293 H235 L236 215
            L229 281 H171 L164 215
            L165 293 H150 L137 209
            L153 175 L181 165 Z
        `,

        "Blusa satinada": `
            M177 163 L164 174
            L168 235 L166 281
            Q200 293 234 281
            L232 235 L236 174 L223 163
            Q200 198 177 163 Z
        `
    };

    let extra = `
        <path d="M175 208 Q188 228 177 264
                 M225 208 Q212 228 223 264"
            fill="none"
            stroke="#fff" opacity=".15"/>
    `;

    if (state.top === "Camisa ejecutiva") {
        extra += `
            <path d="M179 161 L200 182 L181 200 L171 174 Z
                     M221 161 L200 182 L219 200 L229 174 Z"
                fill="#fff" opacity=".28"/>

            <path d="M200 183 V279"
                stroke="#392b23" opacity=".45"/>

            ${[202, 220, 238, 256, 274].map(y =>
                `<circle cx="204" cy="${y}"
                    r="2.3" fill="#c9ad78"/>`
            ).join("")}
        `;
    }

    return garment(shapes[state.top], "dtTopFabric", extra);
}

function createBottom() {

    const shapes = {

        "Pantalón ejecutivo": `
            M168 275 Q200 285 232 275
            Q249 316 243 356
            L237 564 H210 L200 370
            L190 564 H163 L157 356
            Q151 316 168 275 Z
        `,

        "Pantalón amplio": `
            M167 275 Q200 284 233 275
            Q249 312 251 350
            L270 570 H211 L200 359
            L189 570 H130 L149 350
            Q151 312 167 275 Z
        `,

        "Falda midi": `
            M168 275 Q200 283 232 275
            Q254 329 275 446
            Q200 468 125 446
            Q146 329 168 275 Z
        `,

        "Falda lápiz": `
            M168 275 Q200 283 232 275
            Q247 322 242 368
            L230 433 Q200 441 170 433
            L158 368 Q153 322 168 275 Z
        `
    };

    let extra = `
        <path d="M168 278 Q200 287 232 278"
            fill="none"
            stroke="#1b1716"
            stroke-width="5"
            opacity=".35"/>
    `;

    if (state.bottom.includes("Pantalón")) {
        extra += `
            <path d="M179 316 L176 557
                     M221 316 L224 557"
                stroke="#fff" opacity=".12"
                fill="none"/>
        `;
    } else {
        extra += `
            <path d="M181 290 Q164 355 161 432
                     M219 290 Q236 355 239 432"
                stroke="#fff" opacity=".14"
                fill="none"/>
        `;
    }

    return garment(
        shapes[state.bottom],
        "dtBottomFabric",
        extra
    );
}

// 06. VESTIDOS

function createDress() {

    if (state.dress === "Sin vestido") return "";

    const shapes = {
        "Vestido de gala": `
            M177 162 L164 172
            Q163 216 172 247
            L173 273
            Q132 399 76 574
            Q200 610 324 574
            Q268 399 227 273
            L228 247 Q237 216 236 172
            L223 162 Q200 193 177 162 Z
        `,

        "Vestido ejecutivo": `
            M179 162 L152 174
            L134 211 L155 224 L165 210
            Q169 248 169 274
            Q150 330 160 372
            L166 427 Q200 441 234 427
            L240 372 Q250 330 231 274
            Q231 248 235 210
            L245 224 L266 211 L248 174
            L221 162 Q200 182 179 162 Z
        `,

        "Vestido midi": `
            M177 162 L165 173
            L170 245 L172 274
            Q137 349 117 457
            Q200 486 283 457
            Q263 349 228 274
            L230 245 L235 173 L223 162
            Q200 191 177 162 Z
        `,

        "Vestido asimétrico": `
            M179 162 L164 172
            Q164 215 172 250
            L171 274
            Q140 361 110 465
            Q200 444 290 527
            Q262 390 229 274
            L230 245 L233 199
            Q203 190 179 162 Z
        `
    };

    const extra = `
        <path d="M173 271 Q200 285 227 271"
            stroke="#d7ba83"
            stroke-width="3"
            fill="none"
            opacity=".8"/>

        <path d="M185 292 Q167 355 158 418
                 M215 292 Q233 355 242 418"
            fill="none"
            stroke="#fff" opacity=".16"/>
    `;

    return garment(
        shapes[state.dress],
        "dtDressFabric",
        extra
    );
}

// 07. SACOS

function createJacket() {

    if (state.jacket === "Sin saco") return "";

    const wide = state.jacket === "Blazer oversize";

    const shoulder = wide ? 10 : 0;
    const hem = wide ? 335 : 305;

    const path = `
        M179 162
        L${151 - shoulder} 174
        L${129 - shoulder} 217
        L143 302 L163 299
        L164 225 L158 ${hem}
        L194 ${hem} L200 224
        L206 ${hem} L242 ${hem}
        L236 225 L237 299
        L257 302 L${271 + shoulder} 217
        L${249 + shoulder} 174
        L221 162 L200 224 Z
    `;

    return garment(path, "dtJacketFabric", `
        <path d="M179 162 L171 194 L185 205
                 L178 219 L200 261 L222 219
                 L215 205 L229 194 L221 162
                 L200 224 Z"
            fill="#fff" opacity=".18"/>

        <path d="M163 272 H185
                 M215 272 H237"
            stroke="#29221c"
            stroke-width="2"
            opacity=".35"/>

        <circle cx="209" cy="260"
            r="3" fill="#c7a56c"/>

        <circle cx="209" cy="280"
            r="3" fill="#c7a56c"/>
    `);
}

// 08. CALZADO Y ACCESORIOS

function createShoes() {

    if (state.shoes === "Botines") {
        return `
            <path d="M163 539 H190 L190 575
                L199 596 Q180 609 153 598
                L160 579 Z"
                fill="url(#dtShoeFabric)"/>

            <path d="M210 539 H237 L240 579
                L247 598 Q220 609 201 596
                L210 575 Z"
                fill="url(#dtShoeFabric)"/>
        `;
    }

    const heel = state.shoes === "Tacones"
        ? `
            <path d="M163 590 V610 M237 590 V610"
                stroke="${state.shoeColor}"
                stroke-width="5"/>
        ` : "";

    return `
        ${heel}

        <path d="M165 570 Q176 583 190 579
            L196 600 Q176 609 151 600 Z"
            fill="url(#dtShoeFabric)"/>

        <path d="M235 570 Q224 583 210 579
            L204 600 Q224 609 249 600 Z"
            fill="url(#dtShoeFabric)"/>
    `;
}

function createAccessories() {

    let result = "";

    const all = state.accessory === "Conjunto completo";

    if (state.accessory === "Bolso" || all) {
        result += `
            <path d="M264 329 Q280 291 300 329"
                fill="none"
                stroke="#9a7244"
                stroke-width="5"/>

            <rect x="258" y="328"
                width="49" height="43" rx="5"
                fill="#79573c"
                stroke="#b99b69"/>

            <path d="M260 334 H305 L282 352 Z"
                fill="#9c7753"/>

            <rect x="278" y="346"
                width="9" height="7"
                rx="1" fill="#e6ca85"/>
        `;
    }

    if (state.accessory === "Collar" || all) {
        result += `
            <path d="M182 157 Q200 182 218 157"
                stroke="#d9b86d"
                stroke-width="2.5"
                fill="none"/>

            <circle cx="200" cy="177"
                r="4" fill="#d9b86d"/>

            <circle cx="161" cy="113"
                r="3" fill="#d9b86d"/>

            <circle cx="239" cy="113"
                r="3" fill="#d9b86d"/>
        `;
    }

    if (state.accessory === "Cinturón" || all) {
        result += `
            <path d="M169 275 Q200 283 231 275"
                fill="none"
                stroke="#302822"
                stroke-width="7"/>

            <rect x="195" y="273"
                width="12" height="10"
                rx="2"
                fill="#c6a268"/>
        `;
    }

    return result;
}

// 09. DEGRADADOS Y MATERIALES

function fabricGradient(id, color) {

    const shine = {
        "Satén": .45,
        "Seda": .32,
        "Terciopelo": .14,
        "Lino": .08,
        "Algodón": .10
    }[state.material];

    return `
        <linearGradient id="${id}"
            x1="0%" y1="0%" x2="100%" y2="15%">

            <stop offset="0%" stop-color="${color}"/>
            <stop offset="27%" stop-color="${color}"/>
            <stop offset="47%" stop-color="${color}"
                stop-opacity="${1 - shine}"/>
            <stop offset="68%" stop-color="${color}"/>
            <stop offset="100%" stop-color="${color}"/>
        </linearGradient>
    `;
}

function createPattern() {

    let shape = "";

    if (state.pattern === "Rayas") {
        shape = `
            <path d="M4 0 V14"
                stroke="#fff" stroke-width="1.1"/>
        `;
    }

    if (state.pattern === "Cuadros") {
        shape = `
            <path d="M7 0 V14 M0 7 H14"
                stroke="#fff" stroke-width="1"/>
        `;
    }

    return `
        <pattern id="dtPattern"
            width="14" height="14"
            patternUnits="userSpaceOnUse">
            ${shape}
        </pattern>
    `;
}

// 10. ROSTRO DE LAS MODELOS

function createFace() {

    const eyeColor = models[state.model].eyes;

    return `
        <ellipse cx="160" cy="104"
            rx="6" ry="12"
            fill="${state.skin}"/>

        <ellipse cx="240" cy="104"
            rx="6" ry="12"
            fill="${state.skin}"/>

        <path d="M160 83
            Q160 49 200 49
            Q240 49 240 83
            L237 111
            Q231 135 213 145
            Q200 153 187 145
            Q169 135 163 111 Z"
            fill="url(#dtSkinGradient)"/>

        <!-- Cejas -->

        <path d="M171 89 Q181 83 190 89
                 M210 89 Q219 83 229 89"
            stroke="${state.hairColor}"
            stroke-width="2.7"
            stroke-linecap="round"
            fill="none"/>

        <!-- Ojos -->

        <path d="M171 99 Q181 93 191 99
                 Q181 104 171 99 Z"
            fill="#f5ece5"/>

        <path d="M209 99 Q219 93 229 99
                 Q219 104 209 99 Z"
            fill="#f5ece5"/>

        <circle cx="181" cy="98.5"
            r="3.5" fill="${eyeColor}"/>

        <circle cx="219" cy="98.5"
            r="3.5" fill="${eyeColor}"/>

        <circle cx="181" cy="98.5"
            r="1.7" fill="#171412"/>

        <circle cx="219" cy="98.5"
            r="1.7" fill="#171412"/>

        <circle cx="182" cy="97"
            r="1" fill="#fff"/>

        <circle cx="220" cy="97"
            r="1" fill="#fff"/>

        <path d="M171 99 Q181 93 191 99
                 M209 99 Q219 93 229 99"
            stroke="#392922"
            stroke-width="1.5"
            fill="none"/>

        <!-- Nariz -->

        <path d="M199 102 L195 117
                 Q200 121 205 117"
            stroke="#6e4538"
            stroke-width="1.2"
            opacity=".45"
            fill="none"/>

        <!-- Labios -->

        <path d="M189 130
            Q195 125 200 128
            Q205 125 211 130
            Q200 139 189 130 Z"
            fill="#ad6666"/>

        <path d="M190 130 Q200 132 210 130"
            stroke="#794a49"
            stroke-width=".8"
            fill="none"/>

        <!-- Luz facial -->

        <ellipse cx="174" cy="115"
            rx="9" ry="5"
            fill="#c96c61" opacity=".16"/>

        <ellipse cx="226" cy="115"
            rx="9" ry="5"
            fill="#c96c61" opacity=".16"/>

        <ellipse cx="198" cy="77"
            rx="17" ry="6"
            fill="#fff" opacity=".10"/>
    `;
}

// 11. GENERAR MODELO COMPLETO

function createModelSVG() {

    const outfit = state.dress === "Sin vestido"
        ? createBottom() + createTop()
        : createDress();

    return `
        <svg xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 400 640"
            role="img"
            aria-label="Modelo virtual de moda">

            <defs>

                <linearGradient id="dtSkinGradient"
                    x1="0%" x2="100%">

                    <stop offset="0%"
                        stop-color="${state.skin}"
                        stop-opacity=".88"/>

                    <stop offset="45%"
                        stop-color="${state.skin}"/>

                    <stop offset="100%"
                        stop-color="${state.skin}"
                        stop-opacity=".82"/>

                </linearGradient>

                <linearGradient id="dtHairGradient">

                    <stop offset="0%"
                        stop-color="${state.hairColor}"/>

                    <stop offset="45%"
                        stop-color="${state.hairColor}"
                        stop-opacity=".84"/>

                    <stop offset="100%"
                        stop-color="${state.hairColor}"/>

                </linearGradient>

                ${fabricGradient("dtTopFabric", state.topColor)}

                ${fabricGradient("dtBottomFabric", state.bottomColor)}

                ${fabricGradient("dtDressFabric", state.dressColor)}

                ${fabricGradient("dtJacketFabric", state.jacketColor)}

                ${fabricGradient("dtShoeFabric", state.shoeColor)}

                ${createPattern()}

                <radialGradient id="dtShadow">
                    <stop offset="0%"
                        stop-color="#000"
                        stop-opacity=".26"/>
                    <stop offset="100%"
                        stop-color="#000"
                        stop-opacity="0"/>
                </radialGradient>

            </defs>

            <ellipse cx="200" cy="612"
                rx="98" ry="15"
                fill="url(#dtShadow)"/>

            <!-- Cabello posterior -->

            ${createHair(true)}

            <!-- Cuerpo -->

            <path d="
                M184 139 H216
                L221 160
                Q247 165 254 188
                L236 241 L230 272
                Q249 312 242 358
                L234 452 L232 576
                L211 581 L203 455
                L200 370
                L197 455 L189 581
                L168 576 L166 452
                L158 358 Q151 312 170 272
                L164 241 L146 188
                Q153 165 179 160 Z
            "
                fill="url(#dtSkinGradient)"
                stroke="${state.skin}"/>

            <!-- Brazos y manos -->

            <path d="
                M151 184
                Q138 208 137 239
                L132 283 L122 321
                Q115 337 123 344
                Q131 346 136 334
                L145 300
                Q154 270 158 236
                L166 197 Z
            "
                fill="url(#dtSkinGradient)"/>

            <path d="
                M249 184
                Q262 208 263 239
                L268 283 L278 321
                Q285 337 277 344
                Q269 346 264 334
                L255 300
                Q246 270 242 236
                L234 197 Z
            "
                fill="url(#dtSkinGradient)"/>

            <!-- Calzado -->

            ${createShoes()}

            <!-- Prendas -->

            ${outfit}

            ${createJacket()}

            <!-- Rostro -->

            ${createFace()}

            <!-- Peinado frontal -->

            ${createHair(false)}

            <!-- Accesorios -->

            ${createAccessories()}

        </svg>
    `;
}

// 12. ACTUALIZACIÓN EN TIEMPO REAL

function renderModel() {

    const container =
        document.querySelector("#dtVirtualModel");

    container.innerHTML = createModelSVG();

    container.style.transform =
        `translateX(-50%) scale(${state.zoom})`;

    const stage = document.querySelector("#dtStage");

    stage.dataset.lighting = state.lighting;

    document.querySelector("#dtModelLabel").textContent =
        `${state.model.toUpperCase()} / DT COLLECTION`;

    const status = document.querySelector("#dtLookStatus");

    status.textContent =
        `${state.model} · ${state.material} · ${state.hairstyle}`;
}

function syncControls() {

    document.querySelectorAll("[data-dt-key]")
        .forEach(control => {
            control.value = state[control.dataset.dtKey];
        });

    renderModel();
}

// 13. CONJUNTOS PREDEFINIDOS

function executiveLook() {

    Object.assign(state, {
        top: "Camisa ejecutiva",
        topColor: "#f3ede2",
        bottom: "Pantalón ejecutivo",
        bottomColor: "#262626",
        dress: "Sin vestido",
        jacket: "Blazer clásico",
        jacketColor: "#b5a18d",
        hairstyle: "Recogido",
        shoes: "Tacones",
        shoeColor: "#252525",
        accessory: "Bolso",
        material: "Lino",
        pattern: "Liso"
    });

    syncControls();
}

function galaLook() {

    Object.assign(state, {
        dress: "Vestido de gala",
        dressColor: "#541f2b",
        jacket: "Sin saco",
        hairstyle: "Ondulado",
        shoes: "Tacones",
        shoeColor: "#b49a70",
        accessory: "Collar",
        material: "Satén",
        pattern: "Liso",
        lighting: "Pasarela"
    });

    syncControls();
}

function randomLook() {

    const pick = array =>
        array[Math.floor(Math.random() * array.length)];

    const colors = [
        "#541f2b",
        "#171614",
        "#c3ac90",
        "#243d36",
        "#e7dfd2",
        "#23344f",
        "#a77880"
    ];

    state.top = pick(options.top);
    state.bottom = pick(options.bottom);
    state.dress = pick(options.dress);
    state.jacket = pick(options.jacket);
    state.hairstyle = pick(options.hairstyle);
    state.shoes = pick(options.shoes);
    state.accessory = pick(options.accessory);
    state.material = pick(options.material);

    state.topColor = pick(colors);
    state.bottomColor = pick(colors);
    state.dressColor = pick(colors);
    state.jacketColor = pick(colors);

    syncControls();
}

// 14. EXPORTAR CONJUNTO

function downloadLook() {

    const blob = new Blob(
        [createModelSVG()],
        { type: "image/svg+xml;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `DT-${state.model}-Collection.svg`;

    document.body.append(link);

    link.click();
    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}

// 15. EVENTOS

function bindControls() {

    document.querySelectorAll("[data-dt-key]")
        .forEach(control => {

            control.addEventListener("input", event => {

                const key = event.target.dataset.dtKey;

                state[key] = event.target.value;

                if (key === "model") {

                    const model = models[state.model];

                    state.skin = model.skin;
                    state.hairColor = model.hair;

                    syncControls();

                } else {

                    if (key === "top" || key === "bottom") {
                        state.dress = "Sin vestido";

                        document.querySelector(
                            '[data-dt-key="dress"]'
                        ).value = state.dress;
                    }

                    renderModel();
                }
            });
        });

    document.querySelector("#dtExecutive")
        .addEventListener("click", executiveLook);

    document.querySelector("#dtGala")
        .addEventListener("click", galaLook);

    document.querySelector("#dtRandom")
        .addEventListener("click", randomLook);

    document.querySelector("#dtDownload")
        .addEventListener("click", downloadLook);

    document.querySelector("#dtZoomIn")
        .addEventListener("click", () => {
            state.zoom = Math.min(1.8, state.zoom + .15);
            renderModel();
        });

    document.querySelector("#dtZoomOut")
        .addEventListener("click", () => {
            state.zoom = Math.max(.65, state.zoom - .15);
            renderModel();
        });

    document.querySelector("#dtZoomReset")
        .addEventListener("click", () => {
            state.zoom = 1;
            renderModel();
        });
}

// 16. INICIAR DT DRESSING ROOM

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        mountDressingRoom
    );

} else {

    mountDressingRoom();

}

console.log("DT 2.0 — Virtual Couture loaded");
