const admin = require("firebase-admin");

// Initialize Firebase Admin SDK if not already initialized
if (!admin.apps.length) {
  const serviceAccount = require("../firebase-service-account.json"); // 🔒 Replace with your service account file

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

exports.signup = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userRecord = await admin.auth().createUser({
      email,
      password,
    });

    return res.status(201).json({ message: "Signup successful", uid: userRecord.uid });
  } catch (error) {
    console.error("❌ Firebase Signup Error:", error);
    return res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  return res.status(501).json({ message: "Login not implemented from backend" });
};
