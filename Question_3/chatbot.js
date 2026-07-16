function getResponse(message) {

    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! Welcome to Tasty Bites Restaurant.";
    }

    else if (message.includes("menu")) {
        return "Our menu includes Pizza, Burger, Sandwich, Pasta, and Cold Drinks.";
    }

    else if (message.includes("pizza")) {
        return "We have Margherita, Farmhouse, and Veg Loaded Pizza.";
    }

    else if (message.includes("burger")) {
        return "We serve Veg Burger, Cheese Burger, and Crispy Burger.";
    }

    else if (message.includes("price")) {
        return "Our food prices start from ₹99.";
    }

    else if (message.includes("delivery")) {
        return "Home delivery is available within 5 km.";
    }

    else if (message.includes("contact")) {
        return "Call us at 9876543210.";
    }

    else if (message.includes("bye")) {
        return "Thank you for visiting Tasty Bites. Have a great meal!";
    }

    else {
        return "Sorry, I don't understand your question.";
    }
}

module.exports = getResponse;