import * as THREE from 'three';

export function createCheckerboardMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uAnomaly: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uAnomaly;
      varying vec3 vWorldPos;

      void main() {
        vec2 coord = vWorldPos.xz * 0.24 + vec2(0.0, uTime * 0.08);
        vec2 fw = fwidth(coord);
        vec2 p = smoothstep(0.5 - fw, 0.5 + fw, fract(coord));
        float checker = abs(p.x - p.y);

        vec3 dayA = vec3(1.0, 0.988, 0.91);
        vec3 dayB = vec3(0.176, 0.118, 0.243);
        vec3 nightA = vec3(0.0, 0.94, 1.0);
        vec3 nightB = vec3(0.035, 0.023, 0.09);

        vec3 colA = mix(dayA, nightA, uAnomaly);
        vec3 colB = mix(dayB, nightB, uAnomaly);
        vec3 color = mix(colB, colA, checker);

        float dist = length(vWorldPos.xz);
        float fade = 1.0 - smoothstep(32.0, 115.0, dist);

        gl_FragColor = vec4(color, fade * 0.92);
      }
    `,
  });
}
