
// DT RUNWAY — CINEMATIC LIGHTING

precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_material;
uniform float u_light;

float spotlight(
    vec2 uv,
    float origin,
    float target
) {
    float y = 1.0 - uv.y;

    float center = mix(
        origin,
        target,
        y
    );

    float width = .015 + y * .16;

    float beam = exp(
        -pow((uv.x - center) / width, 2.0)
    );

    return beam * (1.0 - y * .55);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;

    vec3 background = vec3(
        .045, .04, .035
    );

    vec3 lightColor = vec3(
        1.0, .82, .54
    );

    float left = spotlight(
        uv,
        .08,
        .55 + sin(u_time * .45) * .18
    );

    float right = spotlight(
        uv,
        .92,
        .45 + cos(u_time * .38) * .18
    );

    float middle = spotlight(
        uv,
        .5,
        .5 + sin(u_time * .25) * .08
    );

    float haze = exp(
        -length((uv - vec2(.5, .65)) * 2.0)
    );

    vec3 result = background;

    result += lightColor * (
        left * .26 +
        right * .26 +
        middle * .12 +
        haze * .035
    ) * u_light;

    gl_FragColor = vec4(result, 1.0);
}
