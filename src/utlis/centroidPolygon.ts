import { polygon, lineString, point } from "@turf/helpers";
import { length } from "@turf/length";
import transformRotate from "@turf/transform-rotate";
import bearing from "@turf/bearing";
import lineOffset from "@turf/line-offset";
import bbox from "@turf/bbox";
import bboxPolygon from "@turf/bbox-polygon";
import { booleanIntersects } from "@turf/boolean-intersects";
import { lineIntersect } from "@turf/line-intersect";
import { destination } from "@turf/destination";
type LonLat = [number, number];
type LinearRing = LonLat[];
type PolygonCoords = LinearRing[];

export function getCenterLineLength(
  coords: PolygonCoords,
  step: number,
  bearingDD: number,
  offset: number
) {
  const getbbox = bbox(polygon(coords));
  const coordsBBOX = bboxPolygon(getbbox).geometry.coordinates as PolygonCoords;

  const firstPoint: LonLat = coordsBBOX[0][0];
  const midPoint: LonLat = coordsBBOX[0][Math.floor(coordsBBOX[0].length / 2)];
  const line = lineString([firstPoint, midPoint]);
  const lineLength = length(line, { units: "meters" });
  const bearingLine: number = bearing(point(firstPoint), point(midPoint));
  const lineRotate = getLineWithBearing(
    line,
    lineLength,
    bearingLine,
    coords,
    step,
    bearingDD,
    offset
  );

  return lineRotate;
}

export function getLineWithBearing(
  line: any,
  lineLength: number,
  bearingLine: number,
  coords: PolygonCoords,
  step: number,
  bearingDD: number,
  offset: number
) {
  const bearingD = bearingDD - normalizeBearing(bearingLine);
  const lineRotate = transformRotate(line, bearingD);
  const countLinesSide = getCountSideLines(lineLength, step);

  var linesOffset: LinearRing = [];
  linesOffset.push(getLineSplited(coords, lineRotate, bearingD, offset) as any);

  for (let i = 1; i <= countLinesSide; i++) {
    const dM = i * step;

    const lineSpRight: any = getLineSplited(
      coords,
      lineOffset(lineRotate, +dM, { units: "meters" }),
      bearingD,
      offset
    );
    const lineSpLeft: any = getLineSplited(
      coords,
      lineOffset(lineRotate, -dM, { units: "meters" }),
      bearingD,
      offset
    );

    lineSpRight && linesOffset.push(lineSpRight);
    lineSpLeft && linesOffset.push(lineSpLeft);
  }
  return linesOffset;
}

// normalize bearing to handle -,+
function normalizeBearing(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

function getCountSideLines(areaPoly: number, step: number): number {
  return Math.ceil(areaPoly / 2 / step);
}

function getLineSplited(
  coords: PolygonCoords,
  line: any,
  bearingD: number,
  offset: number
) {
  const inter = booleanIntersects(line, polygon(coords));
  const points = lineIntersect(line, polygon(coords)).features;
  // adding offset
  const lineOve =
    inter && points
      ? [
          destination(points[0], offset, bearingD, { units: "meters" }).geometry
            .coordinates,
          destination(points[1], offset, bearingD, { units: "meters" }).geometry
            .coordinates,
        ]
      : null;
  return lineOve;
}
