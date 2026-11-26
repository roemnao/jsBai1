// Khởi tạo biến cần dùng
let userName; //dạng undefined
let hour = new Date().getHours(); // dạng object, date có sẵn của JavaScript được dùng để lấy giờ hiện tại.
let eventButton = document.getElementById("btn"); // dạng object, phần tử DOM, trỏ vào button thông qua id "btn"
let greeting = document.getElementById("greet"); // dạng object, phần tử DOM, trỏ vào p thông qua id "greet"
// Khởi tạo
function greetUser() {
    userName = prompt("Please enter your name:") || "my friend"; // Gọi prompt để người dùng nhập tên rồi gán vào biến userName (dạng string), nếu nhấn cancel hoặc để trống rồi nhấn OK thì mặc định gán "my friend".
    eventButton.textContent = "Change your name"; // Thay đổi nội dung button thành "Change your name" dùng khi đổi chức năng web từ khởi động thành đổi tên.
    
    // Kiểm tra giờ hiện tại để điều chỉnh nội dung lời chào.
    if (hour <= 4 || hour >= 21){
        greeting.textContent = "Good Night, " + userName + "!"; // Thay đổi nội dung của thẻ p thành lời chào.
    }
    else if (hour >= 17){
        greeting.textContent = "Good Evening, " + userName + "!"; // Tương tự.
    }
    else if (hour >= 12){
        greeting.textContent = "Good Afternoon, " + userName + "!"; // Tương tự.
    }
    else{
        greeting.textContent = "Good Morning, " + userName + "!"; // Tương tự.
    }
}
eventButton.onclick = greetUser; // Chạy hàm greetUser khi click vào button.