let jokes = [
    "Trà mà không thoát nước gọi là trà gì ? --> Trà tắc :)",
    "Bug không phải là lỗi mà là tính năng :)",
    "Dev không lười, chỉ là tối ưu năng lượng",
    "Code như tình yêu cũ — đọc lại không hiểu mình viết gì",
    "Chạy được là thành công. Tối ưu để sau.",
    " Đi tu chưa chắc thành chín quả, nhưng chơi ngu thì sẽ nhận hậu quả.",
    "Ở nhà em ngoan lắm. Mỗi tội em ít ở nhà.",
    "Nếu cảm thấy cuộc sống eo hẹp, thôi thì cứ đẹp rồi tính sau.",
    "Tôi là một người rất overthinking nhưng riêng việc tiêu tiền thì không.",
    "Hãy luôn theo đuổi giấc mơ của bạn, bằng cách tắt báo thức và ngủ tiếp."
];
const button = document.getElementById("button");
const display = document.getElementById("display");

button.addEventListener("click", () => {
    const random = Math.floor(Math.random() * jokes.length);
    display.textContent = jokes[random];
});