document.addEventListener("DOMContentLoaded", function () {
    const intro = document.getElementById("intro");
    const mainContent = document.getElementById("main-content");

    // Hide intro after animation
    setTimeout(() => {
        intro.style.display = "none";
        mainContent.style.display = "block";
        startTyping();
    }, 3000);

    // Typing effect
    const typingElement = document.querySelector(".typing");
    const text = "and I'm a Web Developer";
    let index = 0;

    function startTyping() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(startTyping, 100);
        }
    }

    // Button click effect
    const button = document.querySelector(".btn");
    button.addEventListener("click", function () {
        const originalText = button.textContent;
        button.textContent = "Thanks! 😁😁";
        button.style.background = "green";
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = "blueviolet";
        }, 1500);
    });
});
