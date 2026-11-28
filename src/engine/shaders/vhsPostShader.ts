export const VHSShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uAnomaly: { value: 0 },
    uManualVhs: { value: 0.34 },
    uGlitchBurst: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAnomaly;
    uniform float uManualVhs;
    uniform float uGlitchBurst;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      // Keep medium VHS (30-40%) crisp & aesthetic; reserve heavy distortion for >75% anomaly or bursts
      float anomalyCurve = smoothstep(0.38, 0.95, uAnomaly);
      float manualCurve = smoothstep(0.0, 1.0, uManualVhs);
      float vhsStrength = clamp(manualCurve * 0.48 + anomalyCurve * 0.72 + uGlitchBurst * 0.95, 0.0, 1.35);

      vec2 centered = vUv - 0.5;
      float edgeDist = length(centered);

      vec2 uv = vUv;
      float warp = 0.025 * vhsStrength * dot(centered, centered);
      uv += centered * warp;

      // Aggressive tracking tears only when anomaly > 0.72, manual > 0.75, or glitch burst active
      float highStress = max(smoothstep(0.72, 0.98, uAnomaly), max(smoothstep(0.75, 1.0, uManualVhs), uGlitchBurst));
      float band = floor(uv.y * 85.0 + uTime * 8.0);
      float tearChance = step(0.988 - highStress * 0.14, rand(vec2(band, floor(uTime * 12.0))));
      float tearShift = (rand(vec2(floor(uTime * 24.0), band)) - 0.5) * 0.036 * highStress * tearChance;
      uv.x = clamp(uv.x + tearShift, 0.001, 0.999);
      uv.y = clamp(uv.y, 0.001, 0.999);

      // Subtle RGB split in normal/medium range; dramatic split at high stress
      float rgbOffset = (0.0005 + edgeDist * 0.0016) * (0.35 + vhsStrength * 1.15) + highStress * 0.0032;
      float r = texture2D(tDiffuse, clamp(uv + vec2(rgbOffset, 0.0), 0.001, 0.999)).r;
      float g = texture2D(tDiffuse, uv).g;
      float b = texture2D(tDiffuse, clamp(uv - vec2(rgbOffset, 0.0), 0.001, 0.999)).b;
      vec3 col = vec3(r, g, b);

      // Gentle edge softening only at outer border
      float blurWeight = smoothstep(0.42, 0.78, edgeDist) * (0.08 + vhsStrength * 0.16);
      if (blurWeight > 0.01) {
        float bo = 0.0022 * (0.4 + vhsStrength);
        vec3 bSample = (
          texture2D(tDiffuse, clamp(uv + vec2(bo, bo), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(-bo, bo), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(bo, -bo), 0.001, 0.999)).rgb +
          texture2D(tDiffuse, clamp(uv + vec2(-bo, -bo), 0.001, 0.999)).rgb
        ) * 0.25;
        col = mix(col, bSample, clamp(blurWeight, 0.0, 0.35));
      }

      // Fine aesthetic scanlines
      float scan = sin(uv.y * 580.0 + uTime * 3.0) * 0.5 + 0.5;
      col *= 1.0 - (0.018 + 0.052 * vhsStrength) * (1.0 - scan);

      // Calibrated grain: subtle at 30-40%, gritty above 75%
      float grainAmp = 0.014 + manualCurve * 0.022 + highStress * 0.068;
      float grain = (rand(uv * 320.0 + vec2(uTime * 19.3, uTime * 7.7)) - 0.5) * grainAmp;
      col += grain;

      // Soft vignette
      float vig = smoothstep(1.02, 0.40, edgeDist * (0.78 + uAnomaly * 0.26));
      col *= mix(1.0, vig, 0.24 + uAnomaly * 0.34);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};
