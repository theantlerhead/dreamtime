import * as THREE from 'three';
import { XR8Promise } from '@8thwall/engine';
import { startTracking } from './tracking.js';
import { loadImageTargets } from './config/targets.js';
import './style.css';

window.THREE = THREE;

async function initialise() {
    const XR8 = await XR8Promise;
    const imageTargets = await loadImageTargets();

    XR8.XrController.configure({
        disableWorldTracking: true,
        imageTargetData: imageTargets
    });

    console.log('Image targets loaded:', imageTargets);

    startTracking(XR8);
}

initialise().catch(console.error);