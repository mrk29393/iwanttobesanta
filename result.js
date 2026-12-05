let score = Number(sessionStorage.getItem("score"));

/** 결과 확인창에서 출력되는 직급 */
let result = "";


/** 결과 확인창에서 출력되는 텍스트 */
let message = "";

/** 결과 확인창에서 춢력되는 이미지 */
let image = "";

$('#resultArea').css('display', 'none');

$('#resultBtn').on('click', async function(){
    try{
        const response = await axios.get("job.json");

        // 데이터 가져오기
        result = response.data[score].result;
        message = response.data[score].message;
        image = response.data[score].image;

        // 결과값 출력
        $('#score').text("맞춘 문제: " + score + " / 4");
        $('#result').text(result);
        $('#message').text(message);
        $('#santa').attr('src', image);

        $('#resultArea').css('display', 'block');
        $(this).css('display', 'none');

    }catch(error){
        alert("오류 발생!")
    }
});