let num = 1;

let selected = false;

let answer = "";

let correct = "";

/** 점수 저장 변수 */
let score = 0;

function loadQuestion(){
    $('#questionNum').text("문제 " + num); // 문제 번호 표시
    
    // 문제 불러온 후 화면에 표시
    $('#question').text(sessionStorage.getItem("question" + num));
    $('#answer1').text(sessionStorage.getItem("answer" + num + "_1"));
    $('#answer2').text(sessionStorage.getItem("answer" + num + "_2"));

    // correct_1 같은 형식으로 정답 선택지를 불러온 후 correct 변수에 저장
    correct = sessionStorage.getItem("correct_" + num);
}

loadQuestion();

$('#nextAnswer').on('click', function() {
    if(selected === false){ // 선택하지 않았을 경우
        alert("정답을 선택해줘!");
        return;
    }

    if(answer === correct){ // 정답 채점
        score++;
    }

    if(num === 4){ // 문제를 모두 풀었을 경우
         sessionStorage.setItem("score", score);

        alert("시험 종료!");
        location.href = "result.html";
        return;
    }

    num++; // 다음 문제로 이동
    loadQuestion();

    // 초기화
    selected = false;
    answer = "";
    resetBoxes();
});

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