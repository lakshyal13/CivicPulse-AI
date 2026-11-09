import wardData from '../data/wardBoundaries.json' with { type: 'json' };

export interface WardInfo {
  wardId: string;
  wardName: string;
  zone: string;
  officeAddress: string;
  activeManagerId: string;
  activeManagerName: string;
  isInsideBoundary: boolean;
  distanceToCenterKm?: number;
}

/**
 * Standard Ray Casting algorithm for point-in-polygon test.
 * point: [lng, lat]
 * polygon: array of [lng, lat]
 */
function isPointInPolygon(point: [number, number], vs: [number, number][]): boolean {
  const x = point[0];
  const y = point[1];
  let inside = false;

  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0];
    const yi = vs[i][1];
    const xj = vs[j][0];
    const yj = vs[j][1];

    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }

  return inside;
}

/**
 * Compute approximate centroid of a polygon
 */
function getPolygonCentroid(coords: [number, number][]): [number, number] {
  let sumLng = 0;
  let sumLat = 0;
  const n = coords.length;
  for (const c of coords) {
    sumLng += c[0];
    sumLat += c[1];
  }
  return [sumLng / n, sumLat / n];
}

/**
 * Haversine distance in Kilometers
 */
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Dynamic Point-In-Polygon Ward Detector.
 * Takes arbitrary (latitude, longitude) and finds which ward boundary polygon it lies in.
 * If outside all defined polygons, dynamically assigns nearest ward or peripheral jurisdiction.
 */
export function findWardForCoordinate(lat: number, lng: number): WardInfo {
  const features = wardData.features as any[];

  // 1. Precise Point-In-Polygon Check
  for (const f of features) {
    const coords = f.geometry.coordinates[0] as [number, number][];
    if (isPointInPolygon([lng, lat], coords)) {
      return {
        wardId: f.properties.wardId,
        wardName: f.properties.wardName,
        zone: f.properties.zone,
        officeAddress: f.properties.officeAddress,
        activeManagerId: f.properties.activeManagerId,
        activeManagerName: f.properties.activeManagerName,
        isInsideBoundary: true,
        distanceToCenterKm: 0
      };
    }
  }

  // 2. If outside exact polygon, find nearest ward centroid
  let nearestWard = features[0];
  let minDistance = 999999;

  for (const f of features) {
    const coords = f.geometry.coordinates[0] as [number, number][];
    const centroid = getPolygonCentroid(coords);
    const dist = haversineKm(lat, lng, centroid[1], centroid[0]);
    if (dist < minDistance) {
      minDistance = dist;
      nearestWard = f;
    }
  }

  // If reasonably close (< 25 km), assign nearest ward
  if (minDistance < 25) {
    return {
      wardId: nearestWard.properties.wardId,
      wardName: nearestWard.properties.wardName,
      zone: nearestWard.properties.zone,
      officeAddress: nearestWard.properties.officeAddress,
      activeManagerId: nearestWard.properties.activeManagerId,
      activeManagerName: nearestWard.properties.activeManagerName,
      isInsideBoundary: false,
      distanceToCenterKm: parseFloat(minDistance.toFixed(2))
    };
  }

  // Otherwise, outer municipal jurisdiction
  return {
    wardId: 'WARD-PERIPHERAL',
    wardName: 'Greater Pune Metropolitan / Peripheral Ward',
    zone: 'Outer Municipal Extent',
    officeAddress: 'PMC Central Headquarters, Shivajinagar, Pune 411005',
    activeManagerId: 'MGR-001',
    activeManagerName: 'PMC Central Operations',
    isInsideBoundary: false,
    distanceToCenterKm: parseFloat(minDistance.toFixed(2))
  };
}
