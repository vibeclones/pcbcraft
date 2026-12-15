
export function pickFabricationZip(limit) {
    return new Promise((resolve, reject) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.zip';
        input.oncancel = () => resolve(null);
        input.onchange = async () => {
            const file = input.files[0];
            if (!file) return resolve(null);
            try {
                if (file.size > limit) throw new Error('Fabrication ZIP exceeds 64 MiB.');
                resolve([file.name, await file.arrayBuffer()]);
            } catch (error) { reject(error); }
        };
        input.click();
    });
}
