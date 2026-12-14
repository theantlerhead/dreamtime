import * as THREE from 'three';

export function createDeepDream() {

    const video = document.createElement('video');

    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = 'auto';

    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    video.style.cssText = `
        position: fixed;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
    `;

    document.body.appendChild(video);

    const texture = new THREE.VideoTexture(video);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    video.addEventListener('loadedmetadata', () => {

        const aspect = video.videoWidth / video.videoHeight;

        if (aspect > 1) {
            texture.repeat.set(1 / aspect, 1);
            texture.offset.set((1 - 1 / aspect) / 2, 0);
        } else {
            texture.repeat.set(1, aspect);
            texture.offset.set(0, (1 - aspect) / 2);
        }

        console.log('DeepDream loaded:', {
            width: video.videoWidth,
            height: video.videoHeight,
            duration: video.duration
        });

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

    video.addEventListener('canplay', play);

    video.addEventListener('playing', () => {
        console.log('DeepDream video playing');
    });

    video.addEventListener('error', () => {
        console.error('DeepDream video error:', video.error);
    });

    document.addEventListener('pointerdown', play);

    video.src = `${import.meta.env.BASE_URL}assets/videos/whitgift_dream.mp4`;

    video.load();

    let lastVideoTime = -1;

    function update(renderer, deltaTime) {

        play();

        if (video.readyState >= video.HAVE_CURRENT_DATA) {

            texture.needsUpdate = true;

            if (Math.floor(video.currentTime) !== lastVideoTime) {

                lastVideoTime = Math.floor(video.currentTime);

                console.log(
                    'DeepDream playback time:',
                    video.currentTime
                );

            }

        }

    }

    function dispose() {

        document.removeEventListener('pointerdown', play);

        video.pause();
        texture.dispose();

        video.removeAttribute('src');
        video.load();
        video.remove();

    }

    return {
        texture,
        update,
        dispose
    };

}