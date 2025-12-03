import admin from "firebase-admin";
import firebase from "@/firebase.env.json";

export const firebaseAdmin = admin.initializeApp({
    credential: admin.credential.cert(firebase as admin.ServiceAccount),
});
