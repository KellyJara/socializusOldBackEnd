type Alphanumeric = string;

/**
 * 🇬🇧 Generates a random verification code composed of letters and numbers.
 * 🇫🇷 Génère un code de vérification aléatoire composé de lettres et de chiffres.
 *
 * @param length - La longueur du code de vérification.
 *
 * @returns - Le code de vérification généré.
 *
 * @example
 * generateVerificationCode(); // Returns a 6-character alphanumeric code such as "zBcXeF"
 * generateVerificationCode(8); // Returns an 8-character alphanumeric code such as "aKoKeF92"
 */
export function generateVerificationCode(length: number = 6): Alphanumeric {
  // Définissez les caractères possibles pour le code. Inclut les lettres majuscules et minuscules et les chiffres.
  const characters: Alphanumeric = '0123456789';
  let result: Alphanumeric = '';

  // Générez un code de la longueur spécifiée.
  for (let i: number = 0; i < length; i += 1) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return result;
}
