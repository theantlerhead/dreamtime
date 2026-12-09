import * as THREE from 'three';
import { createOcean } from './ocean.js';

export function createTicketDream() {
    const ocean = createOcean();

    const geometry = new THREE.PlaneGeometry(1, 1);

    const material = new THREE.MeshBasicMaterial({
        map: ocean.texture,
        side: THREE.DoubleSide
    });

    const plane = new THREE.Mesh(geometry, material);

    plane.visible = false;

    plane.userData.update = (renderer, deltaTime) => {
        ocean.update(renderer, deltaTime);
    };

    return plane;
}