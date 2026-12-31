export type SceneId =
  | 'awakening'
  | 'name-reveal'
  | 'rose-garden'
  | 'bouquet'
  | 'envelope'
  | 'personal-letter'
  | 'finale';

export type QualityTier = 'high' | 'medium' | 'low';

export type ThemeMode = 'dark' | 'light';

export interface SceneMeta {
  index: number;
  id: SceneId;
  labelAr: string;
}

export interface LetterParagraph {
  id: string;
  text: string;
  emphasis?: 'salutation' | 'bold' | 'signature' | 'year' | 'body';
}

export interface CameraKeyframe {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  mobilePosition?: [number, number, number];
  mobileFov?: number;
}

export interface QualityPreset {
  tier: QualityTier;
  dpr: [number, number];
  dustCount: number;
  ambientPetalCount: number;
  heartPetalCount: number;
  enablePostProcessing: boolean;
  bloomIntensity: number;
  shadowMapSize: number;
  roseSegmentDetail: 'high' | 'medium';
  butterflyCount: number;
}

export interface RoseGardenNode {
  id: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
  innerColor: string;
  phraseIndex: number;
  stemHeight: number;
  swayOffset: number;
}
