/**
 * 🇬🇧 Declare global io variable for socket.io to provide type checking.
 * 🇫🇷 Déclarer la variable io globale pour socket.io afin de fournir une vérification de type.
 *
 */
// noinspection ES6ConvertVarToLetConst

import { Server } from 'socket.io';

export declare global {
  declare module globalThis {
    // eslint-disable-next-line no-var, vars-on-top
    var io: Server;
  }
}
