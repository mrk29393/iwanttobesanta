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