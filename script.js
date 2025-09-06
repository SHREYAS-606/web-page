function display() {
    const name = document.getElementById("pname").value.trim();
    const email = document.getElementById("pemail").value.trim();
    const phone = document.getElementById("pphone").value.trim();
    const bio = document.getElementById("pbio").value.trim();

    if (name === "" || email === "") {
        alert("Please fill in both Name and Email before submitting.");
        return; 
    }

  
    document.getElementById("name").textContent = name;
    document.getElementById("email").textContent = email;
    document.getElementById("phone").textContent = phone || "(Not provided)";
    document.getElementById("bio").textContent = bio || "(Not provided)";
}


function dateandtime() {
  const now = new Date();
  const datetime = now.toLocaleString('en-US');
  document.getElementById('q').textContent = datetime;
}
dateandtime();
setInterval(dateandtime, 1000);
