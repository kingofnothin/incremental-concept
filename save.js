let currentBase64 = ""
function save() {
    const JSONstring = JSON.stringify(player)
    localStorage.setItem("player",JSONstring)
    const base64string = btoa(JSONstring)
    currentBase64 = base64string
    console.log(base64string)
}
function load() {
    const savedPlayer = localStorage.getItem("player")
    if (savedPlayer === null) {
        return
    }

    player = JSON.parse(savedPlayer)

    player.tickspeed = E(player.tickspeed)
    player.points = E(player.points)
    player.pointGain = E(player.pointGain)

    for (let upgrade in player.upgrades) {
        player.upgrades[upgrade].level = E(player.upgrades[upgrade].level)
        player.upgrades[upgrade].power = E(player.upgrades[upgrade].power)
        player.upgrades[upgrade].cost = E(player.upgrades[upgrade].cost)
        player.upgrades[upgrade].scale = E(player.upgrades[upgrade].scale)
        player.upgrades[upgrade].scale2 = E(player.upgrades[upgrade].scale2)
    }

    player.rankTiers.rank.level = E(player.rankTiers.rank.level)
    player.rankTiers.rank.cost = E(player.rankTiers.rank.cost)

    player.rankTiers.tier.level = E(player.rankTiers.tier.level)
    player.rankTiers.tier.cost = E(player.rankTiers.tier.cost)

    currentBase64 = btoa(savedPlayer)

    console.log("Save loaded.")
}
setInterval(save,5000)