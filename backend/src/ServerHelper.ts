import fs, { PathLike } from 'node:fs';
import os, { NetworkInterfaceInfo } from 'node:os';

/**
 * 🇬🇧 The arguments to pass to the callback function.
 * 🇫🇷 Les arguments à passer à la fonction de rappel.
 */
export interface CallbackArgs {
  errorMsg: string;
  error: boolean;
  filename: PathLike;
  ip: string;
}

/**
 * 🇬🇧 The type of the callback function.
 * 🇫🇷 Le type de la fonction de rappel.
 */
export interface CallbackType {
  (args: CallbackArgs): void;
}

/**
 * 🇬🇧 Get the IP address of the machine
 * 🇫🇷 Obtenez l'adresse IP de la machine
 *
 * @remarks
 * 🇬🇧 This function retrieves the IP address of the machine. It is used to update the hostname file.
 * It fetches all the interface of the computer, and then it looks for the first non-internal IPv4 address.
 * 🇫🇷 Cette fonction récupère l'adresse IP de la machine. Elle est utilisée pour mettre à jour le fichier hostname.
 * Elle récupère toutes les interfaces de l'ordinateur, puis recherche la première adresse IPv4 non interne.
 *
 * @returns The IP address of the machine
 */
export const getIPAddress = (): string => {
  const interfaces: NodeJS.Dict<NetworkInterfaceInfo[]> =
    os.networkInterfaces();
  // eslint-disable-next-line no-restricted-syntax
  for (const devName of Object.keys(interfaces)) {
    const iface: NetworkInterfaceInfo[] | undefined = interfaces[devName];

    if (!iface) {
      return 'w.x.y.z';
    }
    // eslint-disable-next-line no-restricted-syntax
    for (const alias of iface) {
      if (
        alias.family === 'IPv4' &&
        alias.address !== '127.0.0.1' &&
        !alias.internal
      ) {
        return alias.address;
      }
    }
  }
  return 'w.x.y.z';
};

/**
 * 🇬🇧 Update the hostname file with the IP address of the machine
 * 🇫🇷 Met à jour le fichier hostname avec l'adresse IP de la machine
 *
 * @remarks
 * 🇬🇧 This function updates the hostname file with the IP address of the machine.
 * It creates a backup of the file before modifying it.
 * It also adds a comment to the file indicating the date of the modification.
 * The function uses markers to identify the section of the file to modify.
 * The function calls the callback function with an object containing information about the operation, such as the error message, the error status, the filename, and the IP address.
 * The file modified can be found in the frontend folder.
 * 🇫🇷 Cette fonction met à jour le fichier hostname avec l'adresse IP de la machine.
 * Elle crée une sauvegarde du fichier avant de le modifier.
 * Elle ajoute également un commentaire au fichier indiquant la date de la modification.
 * La fonction utilise des marqueurs pour identifier la section du fichier à modifier.
 * La fonction appelle la fonction de rappel avec un objet contenant des informations sur l'opération, telles que le message d'erreur, le statut d'erreur, le nom du fichier et l'adresse IP.
 * Le fichier modifié peut être trouvé dans le dossier frontend.
 *
 *
 * @param fileToModify - The file to modify
 * @param fileForArchive - The file to archive
 * @param callback - The callback function
 */
export const updateHostnameFile = (
  fileToModify: string,
  fileForArchive: PathLike,
  callback: CallbackType
): void => {
  if (typeof callback !== 'function') {
    throw new TypeError('Callback must be a function');
  }

  const ip: string = getIPAddress();
  let step: number = 1;
  let dateIso: string;
  let contentToModify: string;
  let START_MARKER: string;
  let END_MARKER: string;
  let startIndex: number;
  let endIndex: number;
  let beforeText: string;
  let afterText: string;
  let newIpLine: string;
  let newContent: string;

  try {
    do {
      switch (step) {
        case 1: {
          if (!fs.existsSync(fileToModify)) {
            callback({
              errorMsg: `Source file ${fileToModify} not found`,
              error: true,
              filename: fileToModify,
              ip,
            });
            return;
          }
          step = 2;
          break;
        }

        case 2: {
          dateIso = new Date().toISOString();
          contentToModify = fs.readFileSync(fileToModify, 'utf8');
          fs.writeFileSync(fileForArchive, contentToModify);

          START_MARKER = '(DO_NOT_REMOVE_START)';
          END_MARKER = '(DO_NOT_REMOVE_END)';
          startIndex =
            contentToModify.indexOf(START_MARKER) + START_MARKER.length;
          endIndex = contentToModify.indexOf(END_MARKER);

          beforeText = contentToModify.slice(0, Math.max(0, startIndex));
          afterText = contentToModify.slice(Math.max(0, endIndex));
          newIpLine = `\nconst LOCALHOST_IP = "http://${ip}"; //"http://192.168.UVW.XYZ"; Automatically modified by Backend on ${dateIso}\n//`;

          newContent = `${beforeText}${newIpLine}${afterText}`;
          fs.writeFileSync(fileToModify, newContent);

          callback({
            errorMsg: '',
            error: false,
            filename: fileToModify,
            ip,
          });

          step = 0; // Assurez-vous de mettre fin à la boucle
          break;
        }

        default: {
          // Un cas par défaut pour satisfaire ESLint, même s'il ne fait rien
          break;
        }
      }
    } while (step !== 0);
  } catch (error) {
    if (error instanceof Error) {
      callback({
        errorMsg: error.message,
        error: true,
        filename: fileForArchive,
        ip,
      });
    } else {
      callback({
        errorMsg:
          "Unknown error during hostnameFile update, can't retrieve error message",
        error: true,
        filename: fileForArchive,
        ip,
      });
    }
  }
};
