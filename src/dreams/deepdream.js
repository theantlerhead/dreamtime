
import * as THREE from 'three';

export function createDeepDream() {

    const video = document.createElement('video');

    video.src = `${import.meta.env.BASE_URL}assets/videos/whitgift_recursive.mp4`;

    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = 'auto';

    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const texture = new THREE.VideoTexture(video);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    // Crop the video to a square without stretching
    video.addEventListener('loadedmetadata', () => {

        const aspect = video.videoWidth / video.videoHeight;

        if (aspect > 1) {

            texture.repeat.set(1 / aspect, 1);

            texture.offset.set(
                (1 - 1 / aspect) / 2,
                0
            );

        } else {

            texture.repeat.set(1, aspect);

            texture.offset.set(
                0,
                (1 - aspect) / 2
            );

        }

    });

    let playPending = false;

    function play() {

        if (!video.paused || playPending) {
            return;
        }

        playPending = true;

        video.play()
            .catch(error => {
                console.warn('DeepDream playback:', error);
            })
            .finally(() => {
                playPending = false;
            });

    }

    function update(renderer, deltaTime) {

        play();

        // Three.js updates VideoTexture automatically.

    }

    function dispose() {

        video.pause();
        texture.dispose();

        video.removeAttribute('src');
        video.load();

    }

    play();

    return {
        texture,
        update,
        dispose
    };

}
