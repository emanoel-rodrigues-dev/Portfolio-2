export const presets = [
  { id: 'cinema', name: 'Cinema' },
  { id: 'cortes', name: 'Cortes' },
  { id: 'orbita', name: 'Órbita' },
  { id: 'eco', name: 'Eco' },
  { id: 'particulas', name: 'Partículas' },
  { id: 'iris', name: 'Íris' },
  { id: 'gravura', name: 'Gravura' },
  { id: 'portal', name: 'Portal' },
  { id: 'aurora', name: 'Aurora' },
  { id: 'mosaico', name: 'Mosaico' },
  { id: 'dobra', name: 'Dobra' },
  { id: 'constelacao', name: 'Constelação' },
  { id: 'pelicula', name: 'Película' },
  { id: 'mare', name: 'Maré' },
  { id: 'galeria', name: 'Galeria' },
  { id: 'assinatura', name: 'Assinatura' },
  { id: 'definitiva', name: 'Definitiva' },
] as const;

export type Motion = typeof presets[number]['id'];
export type CanvasMotion = Exclude<Motion, 'cinema' | 'cortes' | 'orbita' | 'eco' | 'particulas'>;

export function isCanvasMotion(id: Motion): id is CanvasMotion {
  return !['cinema', 'cortes', 'orbita', 'eco', 'particulas'].includes(id);
}

export const numberOf = (index: number) => String(index + 1).padStart(2, '0');
