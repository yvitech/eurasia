/**
 * Magnetic physics calculation
 * Restrained displacement (max offset 12px)
 */

export interface MagneticOffset {
  x: number;
  y: number;
}

export function calculateMagneticOffset(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  strength: number = 0.35,
  maxDistance: number = 14
): MagneticOffset {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const deltaX = (clientX - centerX) * strength;
  const deltaY = (clientY - centerY) * strength;

  // Clamp within max distance
  const clampedX = Math.max(-maxDistance, Math.min(maxDistance, deltaX));
  const clampedY = Math.max(-maxDistance, Math.min(maxDistance, deltaY));

  return { x: clampedX, y: clampedY };
}
