document.addEventListener('DOMContentLoaded', () => {
    emailjs.init("NhetxS643lEnZYNsW");

    const sendBtn = document.getElementById('btn3');
    const form = document.querySelector('.form');

    sendBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all fields before sending.");
            return;
        }

        alert(`Yo ${name}, thanks!`);

        const params = { name, email, message };

        emailjs.send("service_i8uxg5l", "template_0d7k4mr", params)
            .then(() => {
                alert("Your message was sent successfully!");
                form.reset();
            })
            .catch((err) => {
                console.error("Failed to send email:", err);
                alert("Something went wrong while sending your message. Please try again.");
            });
    });
});
