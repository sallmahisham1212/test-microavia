import './style.css'
import {GLOBUS} from "./globus.ts";
import {Polygon} from "./polygons/polygon.ts";
import {POLYGONS_LAYER} from "./polygons/layer.ts";
import {createParallelHatching} from "./lines/parallelHatchingAlgorithm.ts";

GLOBUS.planet.addLayer(POLYGONS_LAYER)
POLYGONS_LAYER.events.on('ldblclick', (e: any) => {
    try {
        if (e.pickingObject instanceof Polygon) {
            const polygon = e.pickingObject,
                coordinates = polygon.coordinates;
          coordinates &&  createParallelHatching(coordinates)
    } }catch (e) {
        console.error(e)
    }
})

const entities = POLYGONS_LAYER.getEntities()
if (entities && entities.length > 0) {
    const lastPoly = entities.pop(),
        extent = lastPoly?.getExtent()
    extent && GLOBUS.planet.camera.flyExtent(extent)
}