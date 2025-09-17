import { GLOBUS } from "../globus.ts";
import { Entity } from "@openglobus/og";
import { Vector } from "@openglobus/og";
import { getCenterLineLength } from "../utlis/centroidPolygon.ts";

const layer = new Vector("lines", {});
GLOBUS.planet.addLayer(layer);

export function createParallelHatching(coordinates: [number, number][][]): any {
  // TODO: implement parallel hatching algorithm
  layer.clear();
  const centrline = getCenterLineLength(coordinates, 100, 0, 50);

  centrline.forEach((line) => {
    const entity = new Entity({
      geometry: {
        type: "LINESTRING",
        coordinates: line,
        style: {
          lineWidth: 10,
          lineColor: "rgba(26, 10, 10, 1)",
        },
      },
    });
    layer.add(entity);
  });
}
