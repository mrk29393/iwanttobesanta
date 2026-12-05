let num = 1;

let selected = false;

let answer = "";

let correct = "";

function loadQuestion(){
    $('#questionNum').text("문제 " + num); // 문제 번호 표시
    
    // 문제 불러온 후 화면에 표시
    $('#question').text(sessionStorage.getItem("question" + num));
    $('#answer1').text(sessionStorage.getItem("answer1_" + num));
    $('#answer2').text(sessionStorage.getItem("answer2_" + num));

    // correct_1 같은 형식으로 정답 선택지를 불러온 후 correct 변수에 저장
    correct = sessionStorage.getItem("correct_" + num);
}

loadQuestion();

if(num === 4){
    alert("시험 종료!")
    return;
}

num++;

loadQuestion();
selected = false;

// 답안 선택 기능(click 시 이벤트 발생)
$('#boxA, #boxB').on('click', function(){
    if($(this).attr('id') === 'boxA'){ // 클릭한 객체의 속성(id)가 boxA라면
        answer = "A";
        chooseBox('A');
    } else{
        answer = "B";
        chooseBox('B');
    }
    selected = true;
});