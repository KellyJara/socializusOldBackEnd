import {
  ExpiredSessionToken,
  ExpiredSessionTokenModel,
} from '../SchemaTable/ExpiredSessionTokenModel';
import { AbstractManager } from './AbstractManager';

/**
 * 🇬🇧 Manager class for expired session tokens. Contains CRUD static methods to manage expired session tokens.
 * 🇫🇷 Classe de gestion pour les jetons de session expirés. Contient des méthodes statiques CRUD pour gérer les jetons de session expirés.
 */
class ExpiredSessionTokenManager extends AbstractManager<ExpiredSessionTokenModel> {
  constructor() {
    super(ExpiredSessionToken);
  }

  /**
   * 🇬🇧 Get an expired session token by its token.
   * 🇫🇷 Obtenez un jeton de session expiré par son jeton.
   *
   * @param jwtToken - The JWT token to search for.
   *
   * @returns The expired session token with the specified token, or null if not found.
   */
  static async getExpiredSessionTokenByToken(
    jwtToken: ExpiredSessionTokenModel['jwtToken']
  ): Promise<ExpiredSessionTokenModel | null> {
    return ExpiredSessionToken.findOne({ jwtToken });
  }

  /**
   * 🇬🇧 Create a new expired session token.
   * 🇫🇷 Crée un nouveau jeton de session expiré.
   *
   * @param tokenData - The data for the expired session token.
   *
   * @returns The created expired session token
   */
  static async createToken(tokenData: {
    jwtToken: ExpiredSessionTokenModel['jwtToken'];
  }): Promise<ExpiredSessionTokenModel> {
    const newExpiredSessionToken: ExpiredSessionTokenModel =
      new ExpiredSessionToken(tokenData);

    await newExpiredSessionToken.save();
    return newExpiredSessionToken;
  }
}

export = ExpiredSessionTokenManager;
