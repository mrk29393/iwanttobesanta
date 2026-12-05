// 정답 선택
let num = 1; /*문제 번호를 저장하는 변수*/
let selected = false; /*정답 선택 여부를 저장하는 변수*/
let correct = ""; /*정답 번호를 저장하는 변수*/
$('#boxA, #boxB').on('click', function() {
    if($(this).attr('id') === 'boxA'){
        correct = "A";
        alert("A로 선택 완료!");
        chooseBox('A');
    } else {
        correct = "B";
        alert("B로 선택 완료!");
        chooseBox('B');
    }
    selected = true;
});

// 문제 저장 및 다음 문제로 이동
$('#nextAnswer').on('click', function() {

    // 입력값 검사
    if($('#answer1').val().trim() === "" ||
        $('#answer2').val().trim() === "" ||
        $('#question').val().trim() === "") {
        alert("모든 필드를 입력해줘!");
        return;
    }
    if (selected === false) {
        alert("정답을 먼저 선택해줘!");
        return;
    }

    sessionStorage.setItem("question" +  num, $('#question').val());/*question1의 형식으로 저장(덮어씌움 방지)*/
    sessionStorage.setItem("answer1_" + num, $('#answer1').val());/*answer1의 형식으로 저장(덮어씌움 방지)*/
    sessionStorage.setItem("answer2_" + num, $('#answer2').val());
    sessionStorage.setItem("correct_" + num, correct); /*맞는 답 저장*/

    if (num === 4) {
        alert("문제 등록 완료!");
        location.href = "quiz.html";
        return;
    }

    ++num;
    $('#questionNum').text("문제 " + num);

    // 입력값 초기화
    $('#question').val(""); 
    $('#answer1').val("");
    $('#answer2').val("");

    // 정답 선택 초기화
    selected = false;
    correct = "";
    resetBoxes();

});

function chooseBox(x){
    if (x === 'A') {
        $('#Rbox').attr('src', 'image/box/Rbox_happy.png');
        $('#Gbox').attr('src', 'image/box/Gbox_cry.png');
        $('#boxA pre').css({
            "font-weight": "bold",
            "background-color": "lightgray"
        });
        $('#boxB pre').css({
            "font-weight": "normal",
            "background-color": "white"
        });
    }
    if (x === 'B') {
        $('#Gbox').attr('src', 'image/box/Gbox_happy.png');
        $('#Rbox').attr('src', 'image/box/Rbox_cry.png');
        $('#boxB pre').css({
            "font-weight": "bold",
            "background-color": "lightgray"
        });
        $('#boxA pre').css({
            "font-weight": "normal",
            "background-color": "white"
        });
    }
}
function resetBoxes() {
    $('#boxA pre,#boxB pre').css({
        "font-weight": "normal",
        "background-color": "white"
    });
    $('#Rbox').attr('src', 'image/box/Rbox.png');
    $('#Gbox').attr('src', 'image/box/Gbox.png');
}