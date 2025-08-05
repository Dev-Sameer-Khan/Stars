varying vec3 vColor;
varying float vOffset;
uniform float uTime;

void main() {

    vec2 uv = gl_PointCoord.xy;

    vec2 center = vec2(0.5, 0.5);

    float d = distance(uv, center);

    vec3 white = vec3(1.0, 1.0, 1.0);

    float opacity = 0.05 / d - 0.1;
    opacity += (sin((uTime + vOffset )* vOffset) *0.5) - 0.5;

vec3 finalColor = mix(vColor , white , opacity);


    gl_FragColor = vec4(finalColor, opacity);
}