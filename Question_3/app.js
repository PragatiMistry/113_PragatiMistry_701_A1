const readline = require("readline");
const getResponse = require("./chatbot");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("===== Food Ordering Chatbot =====");
console.log("Type 'bye' to exit.\n");

function chat() {

    rl.question("You: ", (message) => {

        const reply = getResponse(message);

        console.log("Bot:", reply);

        if (message.toLowerCase() === "bye") {
            rl.close();
        } else {
            chat();
        }

    });

}

chat();