let exercise = +prompt("chọn bài tập (1 - 5):");
switch(exercise) {
    case 1:
        //Bài 1
        let a = +prompt("nhập a:");
        let b = +prompt("nhập b:");
        if(a % b === 0) {
        alert("chia hết");
        } else {
        alert("không chia hết");
        }
        break;
    case 2:
        //Bài 2
        let age = +prompt("nhập tuổi:");
        if(age >= 15) {
        alert("đủ điều kiện");
        } else {
        alert("không đủ điều kiện");
        }
        break;
    case 3:
        //Bài 3
        let c = +prompt("nhập 1 số nguyên bất kỳ:");
        if(c > 0) {
        alert("số lớn hơn 0");
        } else if(c === 0) {
        alert("số 0");
        } else {
        alert("số nhỏ hơn 0");
        }
        break;
    case 4:
        //Bài 4
        let x = +prompt("nhập x");
        let y = +prompt("nhập y");
        let z = +prompt("nhập z");
        let max = Math.max(x, y, z);
        alert(max);
        break;
    case 5:    
        //Bài 5
        let score = +prompt("nhập điểm số:");
        if(score >= 9) {
        alert("xuất sắc");
        } else if(score >= 8) {
        alert("giỏi");
        } else if(score >= 7) {
        alert("khá");
        } else if(score >= 5) {
        alert("trung bình");
        } else {
        alert("yếu");
        }
        break;
    default:
        alert("bài tập không tồn tại");
}