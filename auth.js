import { auth, provider } from "./firebase.js";
import { signInWithPopup }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

window.googleLogin = async function () {
  try {
    const result = await signInWithPopup(auth, provider);
    localStorage.setItem("user", JSON.stringify(result.user));
    window.location.href = "services.html";
  } catch (error) {
    alert(error.code + " : " + error.message);
    console.error(error);
  }
};
