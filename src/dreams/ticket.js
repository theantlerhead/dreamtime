
import * as THREE from 'three';
import { createDeepDream } from './deepdream.js';

export function createTicketDream() {

    const dream = createDeepDream();

    const geometry = new THREE.CircleGeometry(
        0.5,
        128
    );

    const material = new THREE.MeshBasicMaterial({

        map: dream.texture,

        side: THREE.DoubleSide,

        toneMapped: false

    });

    const plate = new THREE.Mesh(
        geometry,
        material
    );

    plate.visible = false;

    plate.userData.update = (renderer, deltaTime) => {

        dream.update(renderer, deltaTime);

    };

    return plate;

}
