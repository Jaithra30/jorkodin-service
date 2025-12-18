import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { getAuth, GoogleAuthProvider }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBWTR70VlvJNw6EY-DnCpCkFET3j4iE54Q",
  authDomain: "jorkodin-service.firebaseapp.com",
  projectId: "jorkodin-service"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, provider, db };
