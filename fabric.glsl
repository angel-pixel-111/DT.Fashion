
// DT GLSL — PROCEDURAL TEXTILES

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_material;
uniform float u_light;

float hash(vec2 p) {
    return fract(
        sin(dot(p, vec2(127.1, 311.7))) * 43758.5453
    );
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;

    float wave =
        sin(uv.x * 17.0 + sin(uv.y * 7.0 + u_time * .4))
        * .65;

    wave += sin(uv.x * 33.0 - uv.y * 6.0) * .15;

    vec3 base = vec3(.65, .47, .30);

    float gloss = .8;
    float roughness = .13;
    float weave = .02;

    if (u_material < .5) {
        // Seda
        base = vec3(.66, .48, .31);
        gloss = .75;
    }

    else if (u_material < 1.5) {
        // Satén
        base = vec3(.56, .20, .28);
        gloss = 1.15;
        roughness = .07;
    }

    else if (u_material < 2.5) {
        // Lino
        base = vec3(.73, .64, .49);
        gloss = .12;
        roughness = .55;
        weave = .22;
    }

    else if (u_material < 3.5) {
        // Terciopelo
        base = vec3(.29, .06, .13);
        gloss = .25;
        roughness = .34;
        weave = .09;
    }

    else if (u_material < 4.5) {
        // Algodón
        base = vec3(.84, .80, .72);
        gloss = .08;
        roughness = .65;
        weave = .13;
    }

    else {
        // Cachemira
        base = vec3(.42, .35, .29);
        gloss = .10;
        roughness = .78;
        weave = .17;
    }

    vec3 normal = normalize(
        vec3(wave, cos(uv.y * 10.0) * .25, 1.0)
    );

    vec3 lightDirection = normalize(
        vec3(sin(u_time * .3) * .4, .5, 1.0)
    );

    vec3 color = textileLight(
        base,
        normal,
        lightDirection,
        gloss,
        roughness,
        u_light
    );

    float fibers =
        sin(uv.x * 900.0) * sin(uv.y * 760.0);

    float grain =
        hash(gl_FragCoord.xy) - .5;

    color += fibers * weave * .25;
    color += grain * weave * .35;

    color *= .85 + wave * .17;

    float vignette =
        1.0 - length(uv - .5) * .35;

    gl_FragColor = vec4(
        clamp(color * vignette, 0.0, 1.0),
        1.0
    );
}
