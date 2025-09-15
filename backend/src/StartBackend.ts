import { exec, ExecException, spawn } from 'node:child_process';
import path from 'node:path';
import { updateHostnameFile, CallbackArgs } from './ServerHelper';

// Liste des chemins vers les projets frontend (ajuste selon ta structure)
const frontendProjects = [
  {
    name: 'frontendweb',
    hostnameFile: path.join(__dirname, '../../frontendweb/hostName/hostName.js'),
  },
  {
      name: 'frontendmobile',
      hostnameFile: path.join(__dirname, '../../frontendmobile/hostName/hostName.js'),
    },
];

const startServerConsole = (
  serverStartCommand: string,
  serverStartArgs: string[]
): void => {
  const serverProcess = spawn(serverStartCommand, serverStartArgs);

  serverProcess.stdout.on('data', (data) => console.info(`${data}`));
  serverProcess.stderr.on('data', (data) => console.error(`${data}`));
  serverProcess.on('close', (code) => {
    if (code === 0) console.info('Le serveur backend a démarré avec succès');
    else console.error(`Le serveur s'est terminé avec le code ${code}`);
  });
};

const startServerNoConsole = (
  serverStartCommand: string,
  serverStartArgs: string[]
) => {
  exec(
    `${serverStartCommand} ${serverStartArgs.join(' ')}`,
    (error: ExecException | null, stdout: string, stderr: string): void => {
      if (error) {
        console.error(`Erreur de démarrage : ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`Erreur stderr : ${stderr}`);
        return;
      }
      console.info(`Sortie : ${stdout}`);
    }
  );
};

// Fonction pour mettre à jour tous les fichiers hostname.js
const updateAllFrontends = async (): Promise<boolean> => {
  for (const project of frontendProjects) {
    const backupFile = `${project.hostnameFile}.backup`;

    const result: CallbackArgs = await new Promise((resolve) =>
      updateHostnameFile(project.hostnameFile, backupFile, resolve)
    );

    if (result.error) {
      console.error(
        `❌ Erreur pour ${project.name} : ${result.errorMsg}`
      );
      return false;
    }

    console.info(`✅ ${project.name} mis à jour avec IP: ${result.ip}`);
  }
  return true;
};

// Lancer le processus global
(async () => {
  const success = await updateAllFrontends();

  if (!success) {
    throw new Error('Une ou plusieurs mises à jour de hostName ont échoué');
  }

  // Démarrage du backend
  const serverStartCommand = 'node';
  const serverStartArgs = ['dist/Server.js'];
  const withConsole = process.argv.pop() === 'true';

  if (withConsole) {
    console.info('Démarrage du serveur backend avec console');
    startServerConsole(serverStartCommand, serverStartArgs);
  } else {
    console.info('Démarrage du serveur backend sans console');
    startServerNoConsole(serverStartCommand, serverStartArgs);
  }
})();
