import * as THREE from 'three';

export function createPoolWaterMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uAnomaly: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(pos.x * 1.4 + uTime * 1.6) * 0.045
                   + cos(pos.y * 1.8 - uTime * 1.3) * 0.04;
        pos.z += wave;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uAnomaly;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float causticPattern(vec2 p, float t) {
        vec2 i = p;
        float c = 0.0;
        float inten = 0.05;
        for (int n = 0; n < 3; n++) {
          float time = t * (1.0 - (3.5 / float(n + 1)));
          i = p + vec2(
            cos(time - i.x) + sin(time + i.y),
            sin(time - i.y) + cos(time + i.x)
          );
          c += 1.0 / length(vec2(p.x / (sin(i.x + time) / inten), p.y / (cos(i.y + time) / inten)));
        }
        c /= 3.0;
        c = 1.17 - pow(c, 1.4);
        return clamp(pow(abs(c), 7.0), 0.0, 1.0);
      }

      void main() {
        vec2 p = vWorldPos.xz * 0.35;
        float caustics = causticPattern(p, uTime * 0.65);

        vec3 shallowDay = vec3(0.24, 0.68, 0.74);
        vec3 deepDay = vec3(0.06, 0.36, 0.48);
        vec3 shallowNight = vec3(0.0, 0.65, 0.72);
        vec3 deepNight = vec3(0.02, 0.06, 0.16);

        vec3 base = mix(mix(deepDay, shallowDay, 0.52), mix(deepNight, shallowNight, 0.35), uAnomaly);
        vec3 causticTint = mix(vec3(0.85, 0.98, 0.96), vec3(0.0, 0.85, 0.95), uAnomaly);
        vec3 col = base + causticTint * caustics * 0.38;

        float shimmer = sin(vWorldPos.x * 3.0 + uTime * 2.2) * cos(vWorldPos.z * 3.0 - uTime * 1.9);
        col += causticTint * max(0.0, shimmer) * 0.04;

        gl_FragColor = vec4(col, 0.74);
      }
    `,
  });
}
