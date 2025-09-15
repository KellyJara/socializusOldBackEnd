type Alphanumeric = string;

function generateVerificationCode(length: number = 6): Alphanumeric {
  const characters: Alphanumeric = '0123456789';
  let result: Alphanumeric = '';
  for (let i: number = 0; i < length; i += 1) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export { generateVerificationCode };
