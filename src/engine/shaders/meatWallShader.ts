import * as THREE from 'three';

export function createMeatWallMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uHeartbeat: { value: 0 },
      uAnomaly: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uHeartbeat;
      varying vec2 vUv;
      varying vec3 vNormal;

      void main() {
        vUv = uv;
        vNormal = normal;
        float pulse = sin(uTime * (2.6 + uHeartbeat * 4.5) + position.z * 0.45) * 0.14;
        vec3 displaced = position + normal * pulse;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uHeartbeat;
      uniform float uAnomaly;
      varying vec2 vUv;
      varying vec3 vNormal;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 p = vUv * vec2(7.0, 4.0);
        float n1 = noise(p + vec2(uTime * 0.12, 0.0));
        float n2 = noise(p * 2.4 - vec2(0.0, uTime * 0.18));
        float veins = abs(sin((p.x + n1 * 1.4) * 3.14) * cos((p.y + n2 * 1.4) * 3.14));
        float throb = 0.5 + 0.5 * sin(uTime * (2.6 + uHeartbeat * 4.5));

        vec3 darkTissue = vec3(0.11, 0.015, 0.035);
        vec3 crimson = vec3(0.42, 0.03, 0.08);
        vec3 paleFlesh = vec3(0.76, 0.36, 0.42);

        vec3 col = mix(darkTissue, crimson, smoothstep(0.2, 0.75, n1));
        col = mix(col, paleFlesh, smoothstep(0.65, 0.96, veins) * (0.45 + throb * 0.35));
        col += vec3(0.18, 0.0, 0.04) * throb * (0.3 + uHeartbeat * 0.7);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
