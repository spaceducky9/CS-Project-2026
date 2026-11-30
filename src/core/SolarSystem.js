import {Sun} from '../bodies/Sun.js'
import {Planet} from '../bodies/Planet.js'

export class SolarSystem {
    constructor(scene) {
        this.sun = new Sun();

        this.mercury = new Planet({
            radius: 0.2,
            color: 0x4b4b4b,
            orbit: {
                a: 17.5,
                b: 13,
                period: 15*0.241, //15 period = 1 year
                counterclockwise: false,
                direction: 0,
                
            },
            focusSetting: 'c0.5',
        });

        this.venus = new Planet({
            radius: 0.3, //6000 km radius
            color: 0xffcba0,
            orbit: {
                a: 27.25, //unit in 4 million km
                b: 27,
                period: 15*0.615,
                counterclockwise: false,
                direction: 76,
                
            },
            focusSetting: "focus+",
        });

        this.earth = new Planet({
            radius: 0.32,
            color: 0x5fcfff,
            orbit: {
                a: 152/4,
                b: 149/4,
                period: 15,
                counterclockwise: false,
                direction: 360-11,
            },
            focusSetting: "middle",
        });

        this.mars = new Planet({
            radius: 0.16,
            color: 0xff9b4b,
            orbit: {
                a: 249/4,
                b: 227/4,
                period: 2.1354*15,
                counterclockwise: false,
                direction: 49,
                
            },
            focusSetting: "middle",
        });
        this.jupiter = new Planet({
            radius: 3.5,
            color: 0xffcba0,
            orbit: {
                a: 816/4,
                b: 778/4,
                period: 11.8*15,
                counterclockwise: false,
                direction: 100,
                
            },
            focusSetting: "middle",
        });
        
        this.sun.addTo(scene);
        this.mercury.addTo(scene);
        this.venus.addTo(scene);
        this.earth.addTo(scene);
        this.mars.addTo(scene);
        this.jupiter.addTo(scene);
    }
    
    update(simulationTime) {
        this.mercury.update(simulationTime);
        this.venus.update(simulationTime);
        this.earth.update(simulationTime);
        this.mars.update(simulationTime);
        this.jupiter.update(simulationTime);
    }
}