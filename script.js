const button = document.getElementById("button");
const display = document.getElementById("display");

button.addEventListener("click", () => {
    display.textContent = "Loading...";
    fetch("https://icanhazdadjoke.com/", {
        headers: {
            "Accept": "application/json" 
            // Đổi sang json tránh data.joke bị undefined
        }
    })
    .then(response => response.json())
    .then(data => {
        display.textContent = data.joke;
    })
    .catch(error => {
        display.textContent = "Lỗi mất rồi 😢 Thử lại sau nhé!";
        console.error(error);
    });
});