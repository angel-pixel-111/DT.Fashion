
// DT LIGHTING — TEXTILE SHADING

vec3 textileLight(
    vec3 base,
    vec3 normal,
    vec3 lightDirection,
    float gloss,
    float roughness,
    float intensity
) {
    vec3 viewDirection = vec3(0.0, 0.0, 1.0);

    vec3 halfway = normalize(
        lightDirection + viewDirection
    );

    float diffuse = max(
        dot(normal, lightDirection),
        0.0
    );

    float power = mix(
        100.0,
        5.0,
        clamp(roughness, 0.0, 1.0)
    );

    float specular = pow(
        max(dot(normal, halfway), 0.0),
        power
    );

    float fresnel = pow(
        1.0 - max(dot(normal, viewDirection), 0.0),
        3.0
    );

    vec3 champagneLight = vec3(
        1.0, .91, .78
    );

    vec3 result =
        base * (.30 + diffuse * .75)
        + champagneLight * specular * gloss * .6
        + base * fresnel * .25;

    return result * intensity;
}
