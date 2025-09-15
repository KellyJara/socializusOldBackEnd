const fs = require('fs');
const path = require('path');
const axios = require('axios');

// Liste des fichiers SVG à uploader
const svgs = [
  'Afterwork.svg',
  'Apero.svg',
  'Business.svg',
  'Culture.svg',
  'Dancing.svg',
  'Games.svg',
  'Linguistic.svg',
  'Meal.svg',
  'Movie.svg',
  'Music.svg',
  'MutualHelp.svg',
  'Party.svg',
  'Picnic.svg',
  'Private.svg',
  'Sports.svg',
  'Travel.svg',
];

// Chemin du dossier source contenant vos fichiers SVG
const sourceDir = path.join(__dirname, 'Colors');
// URL de l'endpoint pour ajouter une image sur votre serveur
const uploadEndpoint = 'https://images.socializ.us/server-image/ajouter-image';

// Fonction pour uploader un fichier
const uploadFile = async (filePath:string, fileName: string) => {
  try {
    // Lire le contenu du fichier en tant que base64
    const fileContent = fs.readFileSync(filePath, {encoding: 'base64'});
    const response = await axios.post(uploadEndpoint, {
      nom: fileName, // Assurez-vous que cette propriété correspond à ce que votre API attend
      base64: `data:image/svg+xml;base64,${fileContent}`,
    });

    console.log(`Le fichier ${fileName} a été téléchargé avec succès :`, response.data.link);
  } catch (error) {
    console.error(`Erreur lors du téléchargement du fichier ${fileName}:`, error);
  }
};

// Fonction pour itérer sur chaque fichier SVG et le uploader
const uploadFiles = () => {
  svgs.forEach(fileName => {
    const filePath = path.join(sourceDir, fileName);
    uploadFile(filePath, fileName);
  });
};

// Appeler la fonction d'upload
uploadFiles();
