import { readdirSync, existsSync, writeFileSync } from 'fs';
import { join, basename } from 'path';

function generateTree(dir, prefix = '', isRoot = true) {
    // Lire tous les fichiers et dossiers
    let files;
    try {
        files = readdirSync(dir, { withFileTypes: true });
    } catch (err) {
        console.error(`Erreur lors de la lecture du dossier ${dir}: ${err.message}`);
        return '';
    }

    // Définir les dossiers et fichiers à ignorer
    const ignoredFolders = ['node_modules', '.yarn-integrity', '.git','SmsServerApp'];
    const ignoredFiles = ['package-lock.json', 'yarn.lock', 'tree.txt'];


    // Filtrer pour ne garder que les dossiers et fichiers essentiels
    const filteredFiles = files.filter(entry => {
        const fullPath = join(dir, entry.name);
        const isDirectory = entry.isDirectory();

        // Exclure les dossiers ignorés
        if (isDirectory && ignoredFolders.includes(entry.name)) {
            return false;
        }
        // Exclure les fichiers ignorés
        if (!isDirectory && ignoredFiles.includes(entry.name)) {
            return false;
        }
        // Inclure tous les autres dossiers et fichiers (même vides)
        return true;
    });

    // Trier les fichiers (dossiers d'abord, puis fichiers)
    filteredFiles.sort((a, b) => {
        if (a.isDirectory() && !b.isDirectory()) return -1;
        if (!a.isDirectory() && b.isDirectory()) return 1;
        return a.name.localeCompare(b.name);
    });

    const entries = filteredFiles.map((entry, index) => {
        const filePath = join(dir, entry.name);
        const isDirectory = entry.isDirectory();
        const connector = index === filteredFiles.length - 1 ? '└── ' : '├── ';
        const entryLine = `${prefix}${connector}${entry.name}${isDirectory ? '/' : ''}\n`;

        // Explorer récursivement uniquement les dossiers essentiels
        if (isDirectory) {
            const newPrefix = prefix + (index === filteredFiles.length - 1 ? '    ' : '│   ');
            const subTree = generateTree(filePath, newPrefix);
            // N’afficher que les dossiers avec contenu ou fils (optionnel, mais conservé ici pour ta structure)
            if (subTree.trim() || isRoot) {
                return entryLine + subTree;
            }
            return entryLine;
        }
        return entryLine;
    });

    return entries.join('');
}

// Dossier cible (par défaut : dossier courant)
const targetDir = process.argv[2] || '.';

// Vérifier si le dossier existe
if (!existsSync(targetDir)) {
    console.error(`Le dossier "${targetDir}" n'existe pas.`);
    process.exit(1);
}

// Générer l'arborescence avec le nom du dossier racine
const tree = `${basename(targetDir)}/\n${generateTree(targetDir)}`;
console.log(tree);

// Sauvegarder dans un fichier tree.txt
try {
    writeFileSync('tree.txt', tree, 'utf8');
    console.log('📂 Arborescence enregistrée dans tree.txt');
} catch (err) {
    console.error(`Erreur lors de l'écriture dans tree.txt: ${err.message}`);
}