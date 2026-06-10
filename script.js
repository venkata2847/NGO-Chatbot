function sendMessage() {

    let input = document.getElementById("userInput").value;

    if (input.trim() === "") {
        return;
    }

    let text = input.toLowerCase();

    let reply = "Sorry, I don't understand. Please try another question.";

    if (text.includes("hi") || text.includes("hello")) {
        reply = "Hello! Welcome to our NGO FAQ Chatbot.";
    }
    else if (text.includes("how are you")) {
        reply = "I am doing well. How can I help you today?";
    }
    else if (text.includes("donation")) {
        reply = "You can donate through our NGO website.";
    }
    else if (text.includes("volunteer")) {
        reply = "You can register as a volunteer online.";
    }
    else if (text.includes("contact")) {
        reply = "You can contact us at ngo@example.com.";
    }
    else if (text.includes("where are you")) {
        reply = "Our NGO is located in India.";
    }
    else if (text.includes("ngo")) {
        reply = "Our NGO works to support education, health, and community welfare.";
    }
    else if (text.includes("help")) {
        reply = "I can help with donations, volunteering, contact details, and NGO information.";
    }
    else if (text.includes("thank")) {
        reply = "You're welcome! Have a great day.";
    }
    else if (text.includes("bye")) {
        reply = "Goodbye! Thank you for visiting our NGO.";
    }

    document.getElementById("chatbox").innerHTML +=
        "<div class='user'><b>You:</b> " + input + "</div>";

    document.getElementById("chatbox").innerHTML +=
        "<div class='bot'><b>Bot:</b> " + reply + "</div>";

    document.getElementById("userInput").value = "";

    document.getElementById("chatbox").scrollTop =
        document.getElementById("chatbox").scrollHeight;
}
document.getElementById("userInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});