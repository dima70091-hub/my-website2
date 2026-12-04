// ошибки
function showError(input, errorId, text) {
    const errorElement = document.getElementById(errorId);

    input.classList.add("invalid");
    input.classList.remove("valid");

    errorElement.textContent = text;
}


// удаления ошибки
function clearError(input, errorId) {
    const errorElement = document.getElementById(errorId);

    input.classList.remove("invalid");
    input.classList.add("valid");

    errorElement.textContent = "";
}


// проверка имени
function validateName() {
    const value = username.value.trim();

    if (value.length < 2) {
        showError(
            username,
            "nameError",
            "Введите имя (минимум 2 символа)"
        );
        return false;
    }

    clearError(username, "nameError");
    return true;
}


// проверка почты
function validateEmail() {
    const value = email.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
        showError(
            email,
            "emailError",
            "Введите корректный email"
        );
        return false;
    }

    clearError(email, "emailError");
    return true;
}


// проверка темы обращения
function validateTopic() {
    if (topic.value == "") {
        showError(
            topic,
            "topicError",
            "Выберите тему обращения"
        );
        return false;
    }

    clearError(topic, "topicError");
    return true;
}


// проверка сообщения
function validateMessage() {
    const text = message.value.trim();

    if (text.length < 20) {
        showError(
            message,
            "messageError",
            "Сообщение должно содержать минимум 20 символов"
        );
        return false;
    }

    if (text.length > 500) {
        showError(
            message,
            "messageError",
            "Сообщение не должно превышать 500 символов"
        );
        return false;
    }

    clearError(message, "messageError");
    return true;
}


// проверка согласия
function validateAgreement() {
    const errorElement = document.getElementById("agreementError");

    if (!agreement.checked) {
        errorElement.textContent =
            "Необходимо согласие на обработку данных";

        return false;
    }

    errorElement.textContent = "";
    
    return true;
}


//  подсчет символов
message.addEventListener("input", function() {
    const count = message.value.length;

    charCount.textContent = count;

    const counter = document.querySelector(".counter");

    if (count > 450) {
        counter.classList.add("warning");
    } else {
        counter.classList.remove("warning");
    }
});


// мгновенная проверка данных
username.addEventListener("input", validateName);

email.addEventListener("input", validateEmail);

topic.addEventListener("change", validateTopic);

message.addEventListener("input", validateMessage);

agreement.addEventListener("change", validateAgreement);




