import axios from 'axios';

/**
 * 🇬🇧 The data returned by the SMS service.
 * 🇫🇷 Les données renvoyées par le service de SMS.
 */
interface SmsData {
  to: string;
  message: string;
  success: boolean;
}

/**
 * 🇬🇧 Sends an SMS to a phone number.
 * 🇫🇷 Envoie un SMS à un numéro de téléphone.
 *
 * @param phoneNumber - The phone number to send the SMS to.
 * @param message - The message to send in the SMS.
 */
export const sendSMS = async (
  phoneNumber: string,
  message: string
): Promise<boolean> => {
  try {
    // Service de SMS
    const response: axios.AxiosResponse<SmsData> = await axios.post(
      'https://api.your-sms-service.com/send',
      {
        to: phoneNumber,
        message,
      }
    );
    return response.data.success;
  } catch (error) {
    console.error('Error sending SMS:', error);
    return false;
  }
};
