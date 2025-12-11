jump();
$("#chicken").click(function(){
    $("#win").text("Mat mar MC 😡");
    jump();
});

function jump(){
    let x = Math.random() * 80 + "%";
    let y = Math.random() * 80 + "%";
    $("#chicken").css({ left: x, top: y, position: 'absolute' });
    taunt();
};

function taunt(){
    let lines = [
        "you missed! boomer",
        "sybau ",
        "Your grandma slaps faster",
        "Are you vegetarian?"];
        let r = Math.floor(Math.random() * lines.length);
        $("#msg").text(lines[r]);
        setTimeout(jump, 1000);
}

