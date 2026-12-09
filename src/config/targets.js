const baseUrl = import.meta.env.BASE_URL;

export async function loadImageTargets() {
    const targetPath = `${baseUrl}image-targets/ticket-foil/`;

    const response = await fetch(
        `${targetPath}dream-ticket-foil.json`
    );

    if (!response.ok) {
        throw new Error('Failed to load Dream ticket target');
    }

    const ticket = await response.json();

    ticket.imagePath =
        `${targetPath}${ticket.resources.luminanceImage}`;

    return [ticket];
}