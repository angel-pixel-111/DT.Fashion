
// DT MATERIALS — WEBGL RENDERING ENGINE

const MATERIALS = {
    "Seda": "Tela suave y ligera con reflejos delicados. Ideal para vestidos y blusas elegantes.",
    "Satén": "Tejido de superficie brillante y caída fluida, perfecto para prendas de gala.",
    "Lino": "Fibra natural, transpirable y de textura visible. Ideal para conjuntos frescos.",
    "Terciopelo": "Textura suave y profunda que cambia de apariencia con la iluminación.",
    "Algodón": "Material versátil y cómodo para prendas de uso cotidiano.",
    "Cachemira": "Fibra fina, suave y cálida utilizada en prendas de invierno."
};

const VERTEX = `
    attribute vec2 a_position;

    void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
    }
`;

export function createShaderEngine(canvas, fragmentSource, settings) {
    const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: true
    });

    if (!gl) {
        throw new Error("WebGL no está disponible.");
    }

    function compile(type, source) {
        const shader = gl.createShader(type);

        gl.shaderSource(shader, source);
        gl.compileShader(shader);

        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const error = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(error);
        }

        return shader;
    }

    const vertex = compile(gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);

    const program = gl.createProgram();

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program));
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([
            -1, -1,
             1, -1,
            -1,  1,
             1,  1
        ]),
        gl.STATIC_DRAW
    );

    const position = gl.getAttribLocation(program, "a_position");

    gl.enableVertexAttribArray(position);

    gl.vertexAttribPointer(
        position, 2, gl.FLOAT, false, 0, 0
    );

    const uniforms = {
        resolution: gl.getUniformLocation(program, "u_resolution"),
        time: gl.getUniformLocation(program, "u_time"),
        material: gl.getUniformLocation(program, "u_material"),
        light: gl.getUniformLocation(program, "u_light")
    };

    let active = true;
    let animation = 0;
    let elapsed = 0;
    let previous = performance.now();

    function frame(now) {
        elapsed += Math.min((now - previous) / 1000, .05);
        previous = now;

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        const width = Math.max(
            1, Math.floor(canvas.clientWidth * ratio)
        );

        const height = Math.max(
            1, Math.floor(canvas.clientHeight * ratio)
        );

        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }

        gl.viewport(0, 0, width, height);
        gl.useProgram(program);

        const values = settings();

        gl.uniform2f(uniforms.resolution, width, height);
        gl.uniform1f(uniforms.time, elapsed);
        gl.uniform1f(uniforms.material, values.material);
        gl.uniform1f(uniforms.light, values.light);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        if (active) {
            animation = requestAnimationFrame(frame);
        }
    }

    animation = requestAnimationFrame(frame);

    return {
        pause() {
            active = false;
            cancelAnimationFrame(animation);
            frame(performance.now());
        },

        resume() {
            if (active) return;

            active = true;
            previous = performance.now();
            animation = requestAnimationFrame(frame);
        }
    };
}

export async function initMaterials() {
    const selector = document.querySelector("#materialSelect");
    const title = document.querySelector("#materialTitle");
    const description = document.querySelector("#materialDescription");
    const intensity = document.querySelector("#lightIntensity");

    function update() {
        title.textContent = selector.value;
        description.textContent = MATERIALS[selector.value];
    }

    selector.addEventListener("change", update);
    update();

    try {
        const responses = await Promise.all([
            fetch("/lighting.glsl"),
            fetch("/fabric.glsl")
        ]);

        if (responses.some(response => !response.ok)) {
            throw new Error("No se encontraron los shaders.");
        }

        const [lighting, fabric] = await Promise.all(
            responses.map(response => response.text())
        );

        createShaderEngine(
            document.querySelector("#fabricCanvas"),
            `precision mediump float;\n${lighting}\n${fabric}`,
            () => ({
                material: selector.selectedIndex,
                light: Number(intensity.value)
            })
        );

    } catch (error) {
        console.warn(error);

        document.querySelector(".fabric-display").style.background =
            "repeating-linear-gradient(115deg, #a98a65, #ead5b2 35px, #796049 70px)";

        description.textContent +=
            " Vista gráfica simplificada: WebGL no disponible.";
    }
}
