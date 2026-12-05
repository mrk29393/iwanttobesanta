function loadQuestion(){
    $('#questionNum').text("문제 " + num); // 문제 번호 표시
    // 문제 불러오기
    $('#question').text(sessionStorage.getItem("question" + num));
    $('#answer1').text(sessionStorage.getItem("answer1_" + num));
    
}