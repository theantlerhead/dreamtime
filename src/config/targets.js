const baseUrl = import.meta.env.BASE_URL;

export async function loadImageTargets() {
    const targetPath = `${baseUrl}image-targets/cat-plate-011/`;

    const response = await fetch(
        `${targetPath}cat-plate-011.json`
    );

    if (!response.ok) {
        throw new Error('Failed to load cat plate target');
    }

    const plate = await response.json();

    plate.imagePath = `${targetPath}${plate.resources.luminanceImage}`;

    return [plate];
}