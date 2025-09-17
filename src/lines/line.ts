import {Entity, Geometry} from "@openglobus/og";

export class Line extends Entity {
    declare geometry: Geometry

    constructor(coordinates: [number, number][]) {
        super({
            geometry: {
                type: 'LINESTRING',
                style: {
                    lineWidth: 1000,
                    lineColor: '#060101ff'
                },
                coordinates
            }
        });
    }

    get coordinates() {
        return this.geometry._coordinates;
    }
}
