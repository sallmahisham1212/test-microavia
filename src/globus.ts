import './style.css';
import {control, Globe,  OpenStreetMap} from '@openglobus/og';

let osm = new OpenStreetMap('osm');


let globus = new Globe({
    target: "app",
    name: "Earth",
    layers: [osm],
    resourcesSrc: "./node_modules/@openglobus/og/lib/res",
    fontsSrc: "./node_modules/@openglobus/og/lib/res/fonts"
});
globus.planet.addControl(new control.RulerSwitcher())
export const GLOBUS = globus
