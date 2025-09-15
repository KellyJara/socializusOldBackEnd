import fs from 'node:fs';
import path from 'node:path';
import mkdirp from 'mkdirp';
import dayjs from 'dayjs';

/**
 * 🇬🇧 Return a dayjs object with the current date
 * 🇫🇷 Retourne un objet dayjs avec la date actuelle
 *
 * @param inputDay - The date to convert to a dayjs object
 *
 * @returns The dayjs.Dayjs object
 */
const dayJS = (inputDay: Date | undefined = undefined): dayjs.Dayjs => {
  const day: Date = inputDay || new Date();

  return dayjs(day).locale('fr');
};

/**
 * 🇬🇧 Create a directory if it does not exist
 * 🇫🇷 Crée un répertoire s'il n'existe pas
 *
 * @param name - The name of the directory to create
 */
const createDir = (name: string): void => {
  const createPath: string = path.join(name);
  if (!fs.existsSync(createPath)) {
    mkdirp.sync(createPath);
  }
};

/**
 * 🇬🇧 Logger object to log errors
 * 🇫🇷 Objet Logger pour enregistrer les erreurs
 *
 * @remarks
 * 🇬🇧 The logger logs errors to a file in the 'log/root' directory.
 * The log file is named 'YYYY-MM-DD-root.log'.
 * 🇫🇷 Le journaliseur enregistre les erreurs dans un fichier du répertoire 'log/root'.
 * Le fichier journal est nommé 'AAAA-MM-JJ-root.log'.
 */
export const Logger: { error(errorType: string, message: string): void } = {
  error(errorType: string, message: string): void {
    createDir('log/root');
    const pathLog: string = path.join(
      `log/root/${dayJS().format('YYYY-MM-DD')}-root.log`
    );
    const dataLog: string = `[ERROR] [${errorType.toUpperCase()}] ${message}`;
    fs.writeFile(
      pathLog,
      `${dataLog}\r\n`,
      { flag: 'a' },
      (err: NodeJS.ErrnoException | null): void => {
        if (err) {
          console.info(err);
        }
      }
    );
  },
};
