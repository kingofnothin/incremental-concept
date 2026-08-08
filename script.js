let player = {
    points: new Decimal(0),
    pointGain: new Decimal(1),
    rank: new Decimal(0),
}
let tickspeed = 1000
function updateText () {
    document.getElementById("rank-value").innerText = player.rank
    document.getElementById("point-count").innerText = player.points
    document.getElementById("point-gain").innerText = player.pointGain
}
function pointGain () {
    player.points = player.points.add(player.pointGain)}
setInterval(updateText, tickspeed);
setInterval(pointGain, tickspeed);