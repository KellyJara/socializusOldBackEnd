import http from 'node:http';
import { app } from './App';
import 'dotenv/config';

// en cas de build il faut utiliser UserSocketService
// import { startSocketServer } from "./socket/UserSocketService";

const server: http.Server = http.createServer(app);
const port: number =
  Number.parseInt(process.env.APPLICATION_PORT || '', 10) || 3000;

/**
 * 🇬🇧 Stars the server on {@link port}.
 * 🇫🇷 Démarre le serveur on {@link port}.
 */
server.listen(port, () => {
// 🦊 CRITIQUE: Alors, on a donc un serveur HTTP qui se lance.  L'effort bilingue dans le commentaire, c'est sympa, mais ça donne surtout l'impression que ton code a besoin d'un passeport pour être compris... t'aurais pu juste commenter en Francais !
  console.info(`Serveur en cours d'exécution sur http://localhost:${port}`);      //GB, Here "server" is used to initilaized the socket server and app is used to set this socket into express for a attic access (used socket in route for example if needed) 
});
