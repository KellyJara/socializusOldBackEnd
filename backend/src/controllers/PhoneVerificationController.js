const fs = require("fs/promises");
const path = require("path");
const PhoneVerificationManager = require("../models/Manager/PhoneVerificationManager");
const UserManager = require("../models/Manager/UsersManager");
const { generateVerificationCode } = require("../utils/HelperFunctions");
const { sendSMS } = require("../utils/RequestSmsVerification");
const jwt = require("jsonwebtoken");

const PhoneVerificationController = {
  // Envoi de code de vérification pour les nouveaux utilisateurs
  async sendVerification(req, res) {
    try {
      const { phoneNumber } = req.body;
      console.log("Received phone number for verification:", phoneNumber);
      if (!phoneNumber) {
        console.log("No phone number provided");
        return res.status(400).json({ error: "Phone number is required." });
      }

      // Génération du code de vérification
      const verificationCode = generateVerificationCode();
      console.log("Generated verification code:", verificationCode);

      const message = `Here is your verification code: ${verificationCode}`;
      const smsSent = await sendSMS(phoneNumber, message);
      console.log("SMS sent status:", smsSent);

      if (!smsSent) {
        console.log("Failed to send SMS");
        return res.status(500).json({ error: "Failed to send verification SMS." });
      }

      await PhoneVerificationManager.createVerificationEntry({
        phoneNumber,
        verificationCode,
      });
      console.log("Verification entry created");

      res.status(200).json({ message: "Verification code sent successfully." });
    } catch (error) {
      console.error("Error sending verification SMS:", error);
      res.status(500).json({ error: error.message });
    }
  },

  // Vérification du téléphone pour les nouveaux utilisateurs
  async verifyPhone(req, res) {
    try {
      const { verificationCode } = req.body;
      console.log("Received verification code:", verificationCode);
      const verificationEntry = await PhoneVerificationManager.verifyUser(verificationCode);
      console.log("Verification entry found:", verificationEntry);

      if (!verificationEntry) {
        console.log("Verification code is invalid or has expired");
        return res.status(404).json({ message: "Verification code is invalid or has expired." });
      }

      // Mettre à jour l'utilisateur pour qu'il soit vérifié
      await UserManager.updateUserByPhone(verificationEntry.phoneNumber, {
        isVerified: true,
      });
      console.log("User updated to verified");

      await PhoneVerificationManager.deleteVerificationEntry(verificationEntry._id);
      console.log("Verification entry deleted");

      res.status(200).json({ message: "Phone verified successfully." });
    } catch (error) {
      console.error("Error while verifying phone:", error);
      res.status(500).json({ error: error.message });
    }
  },

  // Envoi de code de vérification pour les utilisateurs existants (réinitialisation du mot de passe)
  async sendVerificationExistingUser(req, res) {
    try {
      const { phoneNumber } = req.body;
      console.log("Received phone number for existing user verification:", phoneNumber);

      if (!phoneNumber) {
        console.log("No phone number provided");
        return res.status(400).json({ error: "Phone number is required." });
      }

      // Vérifier si l'utilisateur existe
      const user = await UserManager.findUserByPhone(phoneNumber);
      console.log("User found:", user);

      if (!user) {
        console.log("User not found");
        return res.status(404).json({ error: "User not found." });
      }

      const verificationCode = generateVerificationCode();
      console.log("Generated verification code:", verificationCode);

      const message = `Here is your verification code: ${verificationCode}`;
      const smsSent = await sendSMS(phoneNumber, message);
      console.log("SMS sent status:", smsSent);

      if (!smsSent) {
        console.log("Failed to send SMS");
        return res.status(500).json({ error: "Failed to send verification SMS." });
      }

      await PhoneVerificationManager.createVerificationEntry({
        phoneNumber,
        verificationCode,
      });
      console.log("Verification entry created");

      res.status(200).json({ message: "Verification code sent successfully." });
    } catch (error) {
      console.error("Error sending verification SMS:", error);
      res.status(500).json({ error: error.message });
    }
  },

  // Vérification du téléphone pour les utilisateurs existants (réinitialisation du mot de passe)
  async verifyPhoneExistingUser(req, res) {
    try {
      const { verificationCode } = req.body;
      console.log("Received verification code:", verificationCode);
      const verificationEntry = await PhoneVerificationManager.verifyUser(verificationCode);
      console.log("Verification entry found:", verificationEntry);

      if (!verificationEntry) {
        console.log("Verification code is invalid or has expired");
        return res.status(404).json({ message: "Verification code is invalid or has expired." });
      }

      const user = await UserManager.findUserByPhone(verificationEntry.phoneNumber);
      console.log("User found:", user);

      if (!user) {
        console.log("User not found");
        return res.status(404).json({ message: "User not found" });
      }

      const payload = { sub: user._id };
      const token = jwt.sign(payload, process.env.SECRET_JWT, {
        expiresIn: "40h",
      });
      console.log("Generated JWT token:", token);

      await PhoneVerificationManager.deleteVerificationEntry(verificationEntry._id);
      console.log("Verification entry deleted");

      res.status(200).json({
        success: true,
        authToken: token,
        user,
        message: "Phone verified successfully.",
      });
    } catch (error) {
      console.error("Error while verifying phone:", error);
      res.status(500).json({ error: error.message });
    }
  },
};

module.exports = PhoneVerificationController;
