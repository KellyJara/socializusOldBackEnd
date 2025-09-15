import multer from 'multer';

const storage = multer.diskStorage({
  /**
   * 🇬🇧 The destination of the uploaded files.
   * 🇫🇷 La destination des fichiers téléchargés.
   *
   * @remarks
   * 🇬🇧 The destination is set to the 'assets/upload' folder.
   * 🇫🇷 La destination est définie sur le dossier 'assets/upload'.
   *
   * @param _req - The request object.
   * @param _file - The file object.
   * @param cb - The callback function.
   */
  destination: (_req, _file, cb) => {
    // eslint-disable-next-line unicorn/no-null
    cb(null, 'assets/upload');
  },

  /**
   * 🇬🇧 The filename of the uploaded files.
   * 🇫🇷 Le nom de fichier des fichiers téléchargés.
   *
   * @remarks
   * 🇬🇧 The filename is set to the current date and time followed by the original name of the file.
   * 🇫🇷 Le nom de fichier est défini sur la date et l'heure actuelles suivies du nom d'origine du fichier.
   *
   * @param _req - The request object.
   * @param file - The file object.
   * @param cb - The callback function.
   */
  filename: (_req, file, cb) => {
    // eslint-disable-next-line unicorn/no-null
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

export = upload;
