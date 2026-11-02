import { describe, it, expect } from 'vitest';
import { CONFIG, CRYSTAL_BASES } from '../src/config';

describe('Freedom Outposts Triangulation & Architecture (Jackal Official 16km Grid)', () => {
  it('should define all 4 primary Freedom Outposts: north, newtown, west, and east', () => {
    expect(CRYSTAL_BASES.north).toBeDefined();
    expect(CRYSTAL_BASES.newtown).toBeDefined();
    expect(CRYSTAL_BASES.west).toBeDefined();
    expect(CRYSTAL_BASES.east).toBeDefined();

    expect(CRYSTAL_BASES.north.name).toBe('Freedom Outpost North');
    expect(CRYSTAL_BASES.newtown.name).toBe('Freedom Outpost Newtown');
    expect(CRYSTAL_BASES.west.name).toBe('Freedom Outpost West');
    expect(CRYSTAL_BASES.east.name).toBe('Freedom Outpost East');

    expect(CRYSTAL_BASES.north.tileX).toBe(141);
    expect(CRYSTAL_BASES.north.tileY).toBe(204);

    expect(CRYSTAL_BASES.newtown.tileX).toBe(-154);
    expect(CRYSTAL_BASES.newtown.tileY).toBe(93);

    expect(CRYSTAL_BASES.west.tileX).toBe(-180);
    expect(CRYSTAL_BASES.west.tileY).toBe(-188);

    expect(CRYSTAL_BASES.east.tileX).toBe(193);
    expect(CRYSTAL_BASES.east.tileY).toBe(-109);

    // Backward-compatibility aliases
    expect((CRYSTAL_BASES as any).south).toBe(CRYSTAL_BASES.east);
    expect((CRYSTAL_BASES as any).northwest).toBe(CRYSTAL_BASES.newtown);
  });

  it('should verify realistic caldera cluster distances between 280 and 520 tiles', () => {
    const distNE = Math.hypot(
      CRYSTAL_BASES.north.tileX - CRYSTAL_BASES.east.tileX,
      CRYSTAL_BASES.north.tileY - CRYSTAL_BASES.east.tileY
    );
    const distNW = Math.hypot(
      CRYSTAL_BASES.north.tileX - CRYSTAL_BASES.west.tileX,
      CRYSTAL_BASES.north.tileY - CRYSTAL_BASES.west.tileY
    );
    const distEW = Math.hypot(
      CRYSTAL_BASES.east.tileX - CRYSTAL_BASES.west.tileX,
      CRYSTAL_BASES.east.tileY - CRYSTAL_BASES.west.tileY
    );
    const distNNT = Math.hypot(
      CRYSTAL_BASES.north.tileX - CRYSTAL_BASES.newtown.tileX,
      CRYSTAL_BASES.north.tileY - CRYSTAL_BASES.newtown.tileY
    );
    const distNTW = Math.hypot(
      CRYSTAL_BASES.newtown.tileX - CRYSTAL_BASES.west.tileX,
      CRYSTAL_BASES.newtown.tileY - CRYSTAL_BASES.west.tileY
    );

    // North to East: ~317 tiles
    expect(Math.round(distNE)).toBeGreaterThanOrEqual(280);
    expect(Math.round(distNE)).toBeLessThanOrEqual(350);

    // North to West: ~506 tiles
    expect(Math.round(distNW)).toBeGreaterThanOrEqual(450);
    expect(Math.round(distNW)).toBeLessThanOrEqual(550);

    // East to West: ~381 tiles
    expect(Math.round(distEW)).toBeGreaterThanOrEqual(350);
    expect(Math.round(distEW)).toBeLessThanOrEqual(420);

    // North to Newtown: ~315 tiles
    expect(Math.round(distNNT)).toBeGreaterThanOrEqual(280);
    expect(Math.round(distNNT)).toBeLessThanOrEqual(350);

    // Newtown to West: ~282 tiles
    expect(Math.round(distNTW)).toBeGreaterThanOrEqual(250);
    expect(Math.round(distNTW)).toBeLessThanOrEqual(320);
  });

  it('should ensure all outposts are well within 4096 map boundaries', () => {
    const maxBound = CONFIG.MAP_SIZE_TILES / 2; // 2048 tiles
    for (const key of ['north', 'newtown', 'west', 'east'] as Array<keyof typeof CRYSTAL_BASES>) {
      const base = CRYSTAL_BASES[key];
      expect(Math.abs(base.tileX)).toBeLessThanOrEqual(maxBound);
      expect(Math.abs(base.tileY)).toBeLessThanOrEqual(maxBound);
    }
  });
});
