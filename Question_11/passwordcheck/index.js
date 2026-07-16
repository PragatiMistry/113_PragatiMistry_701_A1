function checkPassword(password) {

    if (password.length < 8) {
        return "Weak Password";
    }

    if (!/[A-Z]/.test(password)) {
        return "Password should contain at least one uppercase letter.";
    }

    if (!/[0-9]/.test(password)) {
        return "Password should contain at least one number.";
    }

    if (!/[!@#$%^&*]/.test(password)) {
        return "Password should contain at least one special character.";
    }

    return "Strong Password";
}

module.exports = {
    checkPassword
};