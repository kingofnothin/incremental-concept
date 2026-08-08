let player = {
    points: new Decimal(0),
    pointGain: new Decimal(1),
    rank: new Decimal(0),
}
function updateText () {
    const pointsElement = document.getElementById("point-count")
    pointsElement.textContent = player.points;}
function pointGain () {
    player.points = player.points.add(player.pointGain)
    console.log(player.points)}
setInterval(updateText, 1000);
setInterval(pointGain, 1000)