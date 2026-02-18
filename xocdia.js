
const send = document.getElementById("send");
const numBer = document.getElementById("numBer");

function xuLyChuoi(input) {

    // 1️⃣ Chuyển ký tự sang ASCII và nối lại
    let asciiString = "";
    for (let i = 0; i < input.length; i++) {
        asciiString += input.charCodeAt(i);
    }

    // 2️⃣ Tạo số dạng 0.xxxx
    let decimalString = "0." + asciiString;

    // 3️⃣ Chuyển thành số
    let number = parseFloat(decimalString);

    // 4️⃣ Nhân 15000
    let result = number * 18000;

    return result;
}

send.addEventListener("click", function() {
    const nameInput = document.getElementById("nameInput").value;   
    var arr = nameInput.trim().split(" ");
    if(arr[arr.length - 1] == "Dung"){
        numBer.textContent = "50 ca";
    } else {
        var text = xuLyChuoi(nameInput);
        numBer.innerHTML = text.toFixed(0) + " đô";
    }
});
