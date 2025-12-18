import { db } from "./firebase.js";
import { collection, addDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.placeOrder = async function () {
  try {
    console.log("Place order clicked");

    const user = JSON.parse(localStorage.getItem("user"));
    const service = localStorage.getItem("selectedService");

    if (!user || !service) {
      alert("User or service missing");
      return;
    }

    await addDoc(collection(db, "orders"), {
      service: service,
      userId: user.uid,
      userName: user.displayName,
      userEmail: user.email,
      address: {
        house: house.value,
        area: area.value,
        city: city.value,
        pincode: pincode.value
      },
      description: desc.value,
      status: "Pending",
      createdAt: new Date().toLocaleString()
    });

    alert("Order saved to Firebase");
    window.location.href = "tickets.html";

  } catch (error) {
    console.error("Order error:", error);
    alert(error.message);
  }
};
