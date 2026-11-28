import * as THREE from 'three';

export function createSkyMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uAnomaly: { value: 0 },
      uSeraphSky: { value: 0 },
      uLucidTint: { value: 0 }, // 0=default, 1=magenta, 2=cyan, 3=golden
      uDayTop: { value: new THREE.Color('#F7C6D9') },
      uDayBottom: { value: new THREE.Color('#B8B8FF') },
      uNightTop: { value: new THREE.Color('#090617') },
      uNightBottom: { value: new THREE.Color('#240B36') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uAnomaly;
      uniform float uSeraphSky;
      uniform float uLucidTint;
      uniform vec3 uDayTop;
      uniform vec3 uDayBottom;
      uniform vec3 uNightTop;
      uniform vec3 uNightBottom;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        vec3 dayCol = mix(uDayBottom, uDayTop, pow(h, 0.72));
        vec3 nightCol = mix(uNightBottom, uNightTop, pow(h, 0.85));
        vec3 sky = mix(dayCol, nightCol, uAnomaly);

        // Seraph invocation magenta-violet sky shift
        vec3 seraphCol = mix(vec3(0.42, 0.08, 0.56), vec3(0.88, 0.22, 0.72), pow(h, 0.7));
        sky = mix(sky, seraphCol, uSeraphSky * 0.82);

        // Optional Lucid Mode climate tint overrides
        if (uLucidTint > 0.5 && uLucidTint < 1.5) {
          sky = mix(sky, mix(vec3(0.45, 0.06, 0.42), vec3(0.98, 0.35, 0.78), h), 0.72);
        } else if (uLucidTint >= 1.5 && uLucidTint < 2.5) {
          sky = mix(sky, mix(vec3(0.04, 0.28, 0.46), vec3(0.49, 0.96, 1.0), h), 0.72);
        } else if (uLucidTint >= 2.5) {
          sky = mix(sky, mix(vec3(0.96, 0.52, 0.48), vec3(1.0, 0.92, 0.65), h), 0.72);
        }

        // Huge luminous sculpted 2000s cumulus clouds
        if (dir.y > 0.01) {
          vec2 cloudUv = dir.xz / (dir.y + 0.28) * 1.1;
          cloudUv += vec2(uTime * 0.02, uTime * 0.01);
          float c = fbm(cloudUv);
          float cDetail = fbm(cloudUv * 2.3 - vec2(uTime * 0.015, 0.0));
          float puff = mix(c, cDetail, 0.32);
          float cloudMask = smoothstep(0.44, 0.72, puff) * smoothstep(0.01, 0.20, dir.y);
          vec3 dayCloud = vec3(0.99, 0.97, 0.95);
          vec3 nightCloud = vec3(0.28, 0.10, 0.38);
          vec3 cloudCol = mix(dayCloud, nightCloud, uAnomaly * (1.0 - uSeraphSky * 0.5));
          sky = mix(sky, cloudCol, cloudMask * (0.86 - uAnomaly * 0.22));
        }

        // Stars emerging in 3:14 AM or Seraph phase
        float starVis = max(uAnomaly, uSeraphSky * 0.65);
        if (starVis > 0.15 && dir.y > 0.0) {
          vec2 starGrid = floor(dir.xz / max(dir.y, 0.08) * 32.0);
          float s = hash(starGrid);
          if (s > 0.985) {
            float twinkle = 0.55 + 0.45 * sin(uTime * 3.0 + s * 100.0);
            sky += vec3(0.0, 0.94, 1.0) * twinkle * smoothstep(0.15, 0.8, starVis) * 0.75;
          }
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
}
