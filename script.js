function sendWhatsApp(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    const text = `Hello Upepo Security,

Name: ${name}
Email: ${email}
Phone: ${phone}

Message: ${message}`;

    const url = "https://wa.me/254794952394?text=" 
                + encodeURIComponent(text);

    window.open(url, "_blank");
}
alert("upepo js is connected!");