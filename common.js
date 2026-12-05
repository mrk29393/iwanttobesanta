/** 선택한 상자의 경로를 변경
 * @param {"A" | "B"} x
 */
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

/** 선택지 텍스트의 굵기, 뒷배경, 이미지를 원래대로 초기화 */
function resetBoxes() {
    $('#boxA pre,#boxB pre').css({
        "font-weight": "normal",
        "background-color": "white"
    });
    $('#Rbox').attr('src', 'image/box/Rbox.png');
    $('#Gbox').attr('src', 'image/box/Gbox.png');
}