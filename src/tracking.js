import { createTicketDream } from './dreams/ticket.js';

export function startTracking(XR8) {
    const canvas = document.getElementById('camera-feed');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ticketDream = createTicketDream();

    let previousTime = performance.now();

    const status = document.createElement('div');

    status.style.cssText = `
        position: fixed;
        top: 30px;
        left: 0;
        width: 100%;
        text-align: center;
        color: white;
        font-family: sans-serif;
        font-size: 18px;
        z-index: 100;
        pointer-events: none;
        text-shadow: 0 0 5px black;
    `;

    status.textContent = 'Loading image target...';

    document.body.appendChild(status);

    function updateTicket(detail) {
        if (detail.name !== 'dream-ticket-foil') {
            return;
        }

        const targetHeight = Math.min(
            detail.scaledWidth,
            detail.scaledHeight
        ) * detail.scale;

        const ticketWidth = targetHeight * (18 / 7);

        ticketDream.position.copy(detail.position);
        ticketDream.quaternion.copy(detail.rotation);

        ticketDream.scale.set(
            ticketWidth,
            targetHeight,
            1
        );

        ticketDream.visible = true;
    }

    XR8.addCameraPipelineModules([
        XR8.GlTextureRenderer.pipelineModule(),
        XR8.Threejs.pipelineModule(),
        XR8.XrController.pipelineModule(),
        {
            name: 'dreamtime-tracking',

            onStart: () => {
                const { scene } = XR8.Threejs.xrScene();

                scene.add(ticketDream);
            },

            onUpdate: () => {
                const now = performance.now();

                const deltaTime = Math.min(
                    (now - previousTime) / 1000,
                    0.1
                );

                previousTime = now;

                if (!ticketDream.visible) {
                    return;
                }

                const { renderer } = XR8.Threejs.xrScene();

                ticketDream.userData.update(
                    renderer,
                    deltaTime
                );
            },

            listeners: [
                {
                    event: 'reality.imagescanning',
                    process: () => {
                        status.textContent =
                            'Scanning for Dream ticket...';
                    }
                },
                {
                    event: 'reality.imagefound',
                    process: ({ detail }) => {
                        updateTicket(detail);

                        status.textContent =
                            'Dream ticket found!';
                    }
                },
                {
                    event: 'reality.imageupdated',
                    process: ({ detail }) => {
                        updateTicket(detail);
                    }
                },
                {
                    event: 'reality.imagelost',
                    process: ({ detail }) => {
                        if (detail.name !== 'dream-ticket-foil') {
                            return;
                        }

                        ticketDream.visible = false;

                        status.textContent =
                            'Scanning for Dream ticket...';
                    }
                }
            ]
        }
    ]);

    XR8.run({
        canvas,
        webgl2: true,
        allowedDevices: XR8.XrConfig.device().ANY
    });
}