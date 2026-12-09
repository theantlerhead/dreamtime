import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { Sky } from 'three/addons/objects/Sky.js';

export function createOcean() {

    const scene = new THREE.Scene();

    const renderTarget = new THREE.WebGLRenderTarget(
        1024,
        1024
    );

    const camera = new THREE.PerspectiveCamera(
        15,
        1,
        1,
        20000
    );

    camera.position.set(30, 30, 100);
    camera.lookAt(0, 10, 0);

    // Water

    const waterGeometry = new THREE.PlaneGeometry(
        10000,
        10000
    );

    const waterNormals = new THREE.TextureLoader().load(
        `${import.meta.env.BASE_URL}assets/textures/waternormals.jpeg`,
        texture => {
            texture.wrapS = THREE.RepeatWrapping;
            texture.wrapT = THREE.RepeatWrapping;
        }
    );

    const water = new Water(waterGeometry, {
        textureWidth: 512,
        textureHeight: 512,
        waterNormals: waterNormals,
        sunDirection: new THREE.Vector3(),
        sunColor: 0xffffff,
        waterColor: 0x001e0f,
        distortionScale: 3.7,
        fog: false
    });

    water.rotation.x = -Math.PI / 2;

    scene.add(water);

    // Sky

    const sky = new Sky();

    sky.scale.setScalar(10000);

    scene.add(sky);

    // Stars

    const starGeometry = new THREE.BufferGeometry();

    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff
    });

    const starVertices = [];

    for (let i = 0; i < 10000; i++) {

        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = -Math.random() * 2000;

        starVertices.push(x, y, z);
    }

    starGeometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(starVertices, 3)
    );

    const stars = new THREE.Points(
        starGeometry,
        starMaterial
    );

    stars.position.set(0, 0, 200);

    scene.add(stars);

    // Sky settings

    const skyUniforms = sky.material.uniforms;

    skyUniforms.turbidity.value = 0.01;
    skyUniforms.rayleigh.value = 0.116;
    skyUniforms.mieCoefficient.value = 0.005;
    skyUniforms.mieDirectionalG.value = 0.8;

    // Sun

    const sun = new THREE.Vector3();

    const elevation = 2;
    const azimuth = 180;

    const phi = THREE.MathUtils.degToRad(
        90 - elevation
    );

    const theta = THREE.MathUtils.degToRad(
        azimuth - 80
    );

    sun.setFromSphericalCoords(1, phi, theta);

    skyUniforms.sunPosition.value.copy(sun);

    water.material.uniforms.sunDirection.value
        .copy(sun)
        .normalize();

    // Animation

    function update(renderer, deltaTime) {

        water.material.uniforms.time.value += deltaTime;

        const previousTarget = renderer.getRenderTarget();

        try {

            renderer.setRenderTarget(renderTarget);
            renderer.clear();
            renderer.render(scene, camera);

        } finally {

            renderer.setRenderTarget(previousTarget);
        }
    }

    return {
        texture: renderTarget.texture,
        update
    };
}