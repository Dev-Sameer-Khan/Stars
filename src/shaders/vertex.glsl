attribute vec3 aColor;
varying vec3 vColor;
attribute float aOffset;
attribute float aSize;
varying float vOffset;

void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = 100.0 * aSize;

    vColor = aColor;
    vOffset = aOffset;
}   