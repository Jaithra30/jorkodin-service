const file = location.pathname.split("/").pop().replace(".html", "");
const title = file
  .replace(/-/g, " ")
  .replace(/\b\w/g, c => c.toUpperCase());

document.getElementById("pageTitle").innerText =
  file === "index" ? "Dashboard" : title;

// Show form only on add-ticket page
if (file === "add-ticket") {
  document.getElementById("ticketForm").style.display = "block";
}
