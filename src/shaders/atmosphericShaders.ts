export const GOLDEN_DUST_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSpeed;
  varying float vAlpha;
  varying float vWarmth;

  void main() {
    vec3 pos = position;
    float t = uTime * uSpeed + aPhase;

    // Gentle buoyant spiral drift
    pos.y += sin(t * 0.45) * 0.32 + mod(t * 0.14, 1.0) * 0.0;
    pos.x += cos(t * 0.35 + aPhase * 2.0) * 0.24;
    pos.z += sin(t * 0.28 + aPhase) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.42 + 0.58 * sin(t * 1.65 + aPhase * 6.0);
    vAlpha = twinkle * smoothstep(-14.0, -2.5, mvPosition.z);
    vWarmth = fract(aPhase * 3.17);

    gl_PointSize = aSize * uPixelRatio * (18.0 / max(1.0, -mvPosition.z));
  }
`;

export const GOLDEN_DUST_FRAGMENT = /* glsl */ `
  uniform float uIsLight;
  varying float vAlpha;
  varying float vWarmth;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    float core = smoothstep(0.5, 0.06, dist);
    float glow = pow(core, 2.2);

    // Dark mode: luminous champagne gold, warm ivory, subtle blush
    vec3 goldDark = vec3(0.831, 0.706, 0.514);
    vec3 ivoryDark = vec3(1.0, 0.961, 0.910);
    vec3 blushDark = vec3(0.910, 0.706, 0.761);
    vec3 colorDark = mix(goldDark, ivoryDark, vWarmth);
    if (vWarmth > 0.8) {
      colorDark = mix(colorDark, blushDark, (vWarmth - 0.8) * 3.0);
    }

    // Light mode: rich antique gold & soft rose-burgundy motes visible on pearl canvas
    vec3 goldLight = vec3(0.710, 0.514, 0.255);
    vec3 roseLight = vec3(0.651, 0.149, 0.275);
    vec3 blushLight = vec3(0.820, 0.541, 0.608);
    vec3 colorLight = mix(goldLight, blushLight, vWarmth);
    if (vWarmth > 0.78) {
      colorLight = mix(colorLight, roseLight, (vWarmth - 0.78) * 3.0);
    }

    vec3 finalColor = mix(colorDark, colorLight, uIsLight);
    float opacityScale = mix(0.78, 0.62, uIsLight);
    gl_FragColor = vec4(finalColor, glow * vAlpha * opacityScale);
  }
`;

export const VOLUMETRIC_RAY_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const VOLUMETRIC_RAY_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float verticalFade = smoothstep(0.0, 0.65, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
    float edgeSoftness = pow(abs(dot(vNormal, vViewDir)), 1.85);
    float shimmer = 0.86 + 0.14 * sin(uTime * 0.7 + vUv.y * 4.5);
    float alpha = verticalFade * edgeSoftness * uIntensity * shimmer;
    gl_FragColor = vec4(uColor, alpha);
  }
`;
