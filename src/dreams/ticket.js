import * as THREE from 'three';
import { createOcean } from './ocean.js';

export function createTicketDream() {
    const ocean = createOcean();

    const geometry = new THREE.CircleGeometry(0.5, 128);

    const material = new THREE.MeshBasicMaterial({
        map: ocean.texture,
        side: THREE.DoubleSide,
        toneMapped: true
    });

    const plate = new THREE.Mesh(geometry, material);

    plate.visible = false;

    plate.userData.update = (renderer, deltaTime) => {
        ocean.update(renderer, deltaTime);
    };

    return plate;
}