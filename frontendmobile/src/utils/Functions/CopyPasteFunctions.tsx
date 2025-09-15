

async function copyTextToClipboard(text: string) {
    if ('clipboard' in navigator) {
        try {
            await navigator.clipboard.writeText(text);
            console.log('Texte copié avec succès');
        } catch (err) {
            console.error('Erreur lors de la copie du texte', err);
        }
        } else {
        console.log('Presse-papiers non disponible');
        }
    }

export const CopyPasteFunctions = {
    copyTextToClipboard,
};
