(function () {
  emailjs.init("-o1pXyx5kNaXlWuqN");
})();

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  emailjs.send("Freddy01", "template_g81wuul", {
    from_name: name,
    from_email: email,
    message: message
  })
  .then(() => {
    alert("Message sent!");
    form.reset();
  })
  .catch((error) => {
    console.log(error);
    alert("Error sending message");
  });
});