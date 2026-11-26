// Khởi tạo biến cần dùng

let userName; 
//dạng undefined
let hour = new Date().getHours(); 
// dạng object, date có sẵn của JavaScript được dùng để lấy giờ hiện tại.
let eventButton = document.getElementById("btn"); 
// dạng object, phần tử DOM, trỏ vào button thông qua id "btn"
let greeting = document.getElementById("greet"); 
// dạng object, phần tử DOM, trỏ vào p thông qua id "greet"



// Khởi tạo hàm greetUser để thay đổi nội dung lời chào dựa vào giờ hiện tại và tên người dùng.

function greetUser() {
    // Kiểm tra giờ hiện tại để điều chỉnh nội dung lời chào.
    if (hour <= 4 || hour >= 21){
        greeting.textContent = "Good Night, " + userName + "!"; 
        // Thay đổi nội dung của thẻ p thành lời chào.
    }
    else if (hour >= 17){
        greeting.textContent = "Good Evening, " + userName + "!"; 
        // Tương tự.
    }
    else if (hour >= 12){
        greeting.textContent = "Good Afternoon, " + userName + "!"; 
        // Tương tự.
    }
    else{
        greeting.textContent = "Good Morning, " + userName + "!"; 
        // Tương tự.
    }
}
// Khi click vào button thì chạy một hàm ẩn danh (chứa các code thực hiện việc thay đổi nội dung hiển thị trên web).
eventButton.onclick = function() { // gán hàm onclick của thẻ button bằng hàm này.
	eventButton.textContent = "Change your name"; // Thay đổi nội dung button thành "Change your name" dùng khi đổi chức năng button từ khởi động thành đổi tên.
    userName = prompt("Please enter your name:") || "my friend"; 
    // Gọi prompt để người dùng nhập tên rồi gán vào biến userName (dạng string), nếu nhấn cancel hoặc để trống rồi nhấn OK thì prompt trả về NULL / chuỗi rỗng, khi đó so sánh trả về "my friend" là giá trị mặc định rồi gán vào biến userName.
    greetUser(); 
    // Chạy hàm greetUser khi click vào button.
};
