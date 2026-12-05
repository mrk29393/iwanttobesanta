let score = Number(sessionStorage.getItem("score"));

/** 결과 확인창에서 출력되는 직급 */
let result = "";


/** 결과 확인창에서 출력되는 텍스트 */
let message = "";

/** 결과 확인창에서 춢력되는 이미지 */
let image = "";

$('#resultArea').css('display', 'none');

$('#resultBtn').on('click', function(){
    $('#score').text("맞춘 문제: " + score + " / 4")

    $('#resultArea').css('display', 'block');
    $(this).css('display', 'none');

    if(score === 0){
        result = "그냥 할아버지"
        message = "산타의 길이란 멀고도 험난하네..."
        image = 'image/santa/santa_OTL.png';
    }
    else if(score >= 1 && score <= 2){
        result = "선물상자"
        message = "나는 선물을 고르는 센스가 없으니까, 안전하게 보호해줄래!"
        image = 'image/box/gBox_happy.png';
    }
    else if(score === 3){
        result = "루돌프"
        message = "분명 합격했는데, 왜 썰매만 끌게 시키는거지?"
        image = "image/santa/driver.png"
    }
    else if(score === 4){
        result = "산타할아버지"
        message = "산타 장원급제로 금의환향!"
        image = "image/santa/santa.png"
    }

    // 결과값 출력
    $('#result').text(result);
    $('#message').text(message);
    $('#santa').attr('src', image);
});