import * as THREE from 'three';

export function createWetFloorMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uAnomaly: { value: 0 },
      uBlackout: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uAnomaly;
      uniform float uBlackout;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        // Subtle puddle ripple warp
        float ripple = sin(vWorldPos.x * 2.4 + uTime * 1.1) * cos(vWorldPos.z * 1.8 - uTime * 0.9) * 0.08;
        vec2 p = vWorldPos.xz + vec2(ripple, ripple * 0.6);

        // Dark glossy damp tile grid
        vec2 grid = abs(fract(p * 0.85) - 0.5);
        float seam = 1.0 - smoothstep(0.46, 0.50, max(grid.x, grid.y));
        vec3 base = mix(vec3(0.06, 0.04, 0.09), vec3(0.11, 0.07, 0.14), seam);

        // Projected reflection of overhead fluorescent ceiling strips (at z = -2, -12, -22, -32)
        float stripMask = 0.0;
        for (int i = 0; i < 4; i++) {
          float lz = -2.0 - float(i) * 10.0;
          float dz = abs(p.y - lz);
          float dx = abs(p.x);
          float glow = exp(-dz * 1.1) * exp(-dx * 0.65);
          stripMask += glow;
        }

        // Pink / Cyan wall reflection along edges
        float wallBounce = smoothstep(1.2, 4.2, abs(vWorldPos.x));
        vec3 bounceCol = mix(vec3(0.88, 0.56, 0.72), vec3(0.0, 0.75, 0.88), clamp(sin(vWorldPos.z * 0.3) * 0.5 + 0.5, 0.0, 1.0));
        vec3 lampCol = mix(vec3(0.95, 0.92, 0.88), vec3(1.0, 0.15, 0.35), uAnomaly * 0.75);

        vec3 col = base + lampCol * stripMask * 0.62 + bounceCol * wallBounce * 0.24;
        col *= 1.0 - uBlackout * 0.94;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
