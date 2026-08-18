function E(x) {return new Decimal(x)}
function upd(x,y) {document.getElementById(x).innerText = y}


let player = {
    tickspeed: 200,
    points: E(10),
    pointGain: E(1),
    upgrades: {
    pointIncreaser: {
        level: E(0),
        power: E(1),
        cost: E(10),
        scale: E(1.25),
        scale2: E(0.1)
    },
    pointMultiplier: {
        level: E(0),
        power: E(1),
        cost: E(100),
        scale: E(1.75),
        scale2: E(0.1)
    },
    pointBooster: {
        level: E(0),
        power: E(1),
        cost: E(1000),
        scale: E(2.25),
        scale2: E(0.1)
    }
    },
    rankTiers: {
            rank: {
        level: E(0),
        cost: E(10),
        scale: E(15),
        scale2: E(1),
    },
    tier: {
        level: E(0),
        cost: E(6),
        scale: E(2.25),
        scale2: E(1)
    }
    },
    rankTierBenefits: {
        rank: {
        1: ["1","Unlock a new Point Upgrade."],
        2: ["2","Unlock 2nd Point Upgrade. Point Increaser scales 10% less."],
        3: ["3","Unlock 3rd Point Upgrade. Point Multiplier scales 10% less. Point Increaser boosts itself."],
        4: ["4","Point Booster scales 10% less. Point Multiplier boosts itself."],
        5: ["5","Point Booster boosts itself."],
        6: ["6", "Permanenly unlock Tier."],
        7: ["7", "Ranks squared boost Point gain."],
        13:["13", "Triple Point gain."],},
    tier: {
        1: ["1", "Ranks require 20% less Points."],
        2: ["2", "Endgame. Point gain is raised by 1.15"],
    }
    }
}

function calculateCost(upgrade) {
    if (!(player.upgrades[upgrade].level.equals(E(0)))) {
    let currentCost = player.upgrades[upgrade].cost
    let mult = player.upgrades[upgrade].scale
    let level = player.upgrades[upgrade].level.mul(player.upgrades[upgrade].scale2)
    mult = mult.add(level)
    player.upgrades[upgrade].cost = currentCost.mul(mult) }
}

function calculatePower(upgrade) {
    if (upgrade == "pointIncreaser") {

        if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(3))) {
            let selfboost = player.upgrades.pointIncreaser.level.div(E(5))

            player.upgrades.pointIncreaser.power =
                player.upgrades.pointMultiplier.power
                    .mul(player.upgrades.pointMultiplier.level)
                    .add(selfboost)
                    .add(E(1))
        } else {
            player.upgrades.pointIncreaser.power =
                player.upgrades.pointMultiplier.power
                    .mul(player.upgrades.pointMultiplier.level)
                    .add(E(1))
        }

    } else if (upgrade == "pointMultiplier") {

        if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(4))) {
            let selfboost = player.upgrades.pointMultiplier.level.div(E(10))

            player.upgrades.pointMultiplier.power =
                player.upgrades.pointBooster.power
                    .mul(player.upgrades.pointBooster.level)
                    .add(selfboost)
                    .add(E(1))
        } else {
            player.upgrades.pointMultiplier.power =
                player.upgrades.pointBooster.power
                    .mul(player.upgrades.pointBooster.level)
                    .add(E(1))
        }

    } else if (upgrade == "pointBooster") {

        if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(5))) {
            let selfboost = player.upgrades.pointBooster.level.div(E(20))

            player.upgrades.pointBooster.power =
                selfboost.add(E(1))
        } else {
            player.upgrades.pointBooster.power = E(1)
        }
    }
}
function calculateRankTier(rank) {
    if (rank == "rank" && player.rankTiers.rank.level.equals(E(1))) {
         player.rankTiers.rank.cost = E(100)
    }
    else if (rank == "tier" && player.rankTiers.tier.level.equals(E(1))) {
        player.rankTiers.tier.cost = E(14)
    }
    else {
        let currentCost = player.rankTiers[rank].cost
        let level = player.rankTiers[rank].level.mul(player.rankTiers[rank].scale2)
        let mult = player.rankTiers[rank].scale.add(level)
        let calculatedCost = currentCost.mul(mult)
        if (player.rankTiers.tier.level.greaterThanOrEqualTo(E(1)) && rank=="rank") {
            calculatedCost = calculatedCost.mul(E(0.8))
        }
        player.rankTiers[rank].cost = calculatedCost
     }
    }

function rankBenefit(rank) {
    switch (true) {
        case (rank.equals(E(0))):
            return player.rankTierBenefits.rank["1"];
        case (rank.equals(E(1))):
            return player.rankTierBenefits.rank["2"];
        case (rank.equals(E(2))):
            return player.rankTierBenefits.rank["3"];
        case (rank.equals(E(3))):
            return player.rankTierBenefits.rank["4"];
        case (rank.equals(E(4))):
            return player.rankTierBenefits.rank["5"];
        case (rank.equals(E(5))):
            return player.rankTierBenefits.rank["6"];
        case (rank.equals(E(6))):
            return player.rankTierBenefits.rank["7"];
        case (rank.greaterThanOrEqualTo(E(7)) && rank.lessThan(E(13))):
            return player.rankTierBenefits.rank["13"];
        case (rank.greaterThanOrEqualTo(E(13))):
             document.getElementById("rank-benefit-number").hidden = true
            document.getElementById("rank-benefit-effect").hidden = true
        return ["",""]
    }
}

function tierBenefit(tier) {
    switch (true) {
        case (tier.equals(E(0))):
            return player.rankTierBenefits.tier["1"]
        case (tier.equals(E(1))):
            return player.rankTierBenefits.tier["2"]
        case (tier.greaterThanOrEqualTo(E(2))):
            document.getElementById("tier-benefit-number").hidden = true
            document.getElementById("tier-benefit-effect").hidden = true
        return ["",""]
    }
}

function updateText () {
    upd("rank-value", player.rankTiers.rank.level)
    upd("tier-value",player.rankTiers.tier.level)
    upd("point-count", player.points)
    upd("point-gain", player.pointGain)
    upd("rank-cost", player.rankTiers.rank.cost)
    upd("tier-cost", player.rankTiers.tier.cost)
    upd("rank-benefit-number", rankBenefit(player.rankTiers.rank.level)[0])
    upd("rank-benefit-effect", rankBenefit(player.rankTiers.rank.level)[1])
    upd("tier-benefit-number", tierBenefit(player.rankTiers.tier.level)[0])
    upd("tier-benefit-effect", tierBenefit(player.rankTiers.tier.level)[1])
    upd("point-increaser-cost", player.upgrades.pointIncreaser.cost)

    if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(1))) {
        document.getElementById("point-upgrades").hidden = false
        document.getElementById("point-increaser").hidden = false
        if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(2))) {
            document.getElementById("point-multiplier").hidden = false
            if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(3))) {
                document.getElementById("point-booster").hidden = false
            }
    }
}

    upd("point-multiplier-cost", player.upgrades.pointMultiplier.cost)
    upd("point-booster-cost", player.upgrades.pointBooster.cost)
    upd("point-increaser-power", player.upgrades.pointIncreaser.power)
    upd("point-multiplier-power", player.upgrades.pointMultiplier.power)
    upd("point-booster-power", player.upgrades.pointBooster.power)

    calculatePower("pointIncreaser")
    calculatePower("pointMultiplier")
    calculatePower("pointBooster")
}

function rankUp (force) {
    if (force==true) {
        player.points = E(0)
        player.upgrades.pointIncreaser.level = E(0)
        player.upgrades.pointMultiplier.level = E(0)
        player.upgrades.pointBooster.level = E(0)
        player.upgrades.pointIncreaser.cost = E(10)
        player.upgrades.pointMultiplier.cost = E(100)
        player.upgrades.pointBooster.cost = E(1000)
    }
    else {
    if (player.points.greaterThanOrEqualTo(player.rankTiers.rank.cost)) {
        player.points = E(0)
        player.upgrades.pointIncreaser.level = E(0)
        player.upgrades.pointMultiplier.level = E(0)
        player.upgrades.pointBooster.level = E(0)
        player.rankTiers.rank.level = player.rankTiers.rank.level.add(E(1))
        player.upgrades.pointIncreaser.cost = E(10)
        player.upgrades.pointMultiplier.cost = E(100)
        player.upgrades.pointBooster.cost = E(1000)
        switch (true) {
            case (player.rankTiers.rank.level.equals(E(2))):
                player.upgrades.pointIncreaser.scale = player.upgrades.pointIncreaser.scale.mul(E(0.9))
                player.upgrades.pointIncreaser.scale2 = player.upgrades.pointIncreaser.scale2.mul(E(0.9))
                break;
            case (player.rankTiers.rank.level.equals(E(3))):
                player.upgrades.pointMultiplier.scale = player.upgrades.pointMultiplier.scale.mul(E(0.9))
                player.upgrades.pointMultiplier.scale2 = player.upgrades.pointMultiplier.scale2.mul(E(0.9))
                break;
            case (player.rankTiers.rank.level.equals(E(4))):
                player.upgrades.pointBooster.scale = player.upgrades.pointBooster.scale.mul(E(0.9))
                player.upgrades.pointBooster.scale2 = player.upgrades.pointBooster.scale2.mul(E(0.9))
        }
        calculateRankTier("rank")
    } }
}

function tierUp () {
    if (player.rankTiers.tier.level.greaterThanOrEqualTo(player.rankTiers.tier.cost)) {
        rankUp(true)
        player.rankTiers.rank.level = E(0)
        player.rankTiers.rank.cost = E(10)
        player.upgrades.pointIncreaser.scale = player.upgrades.pointIncreaser.scale.div(E(0.9))
        player.upgrades.pointIncreaser.scale2 = player.upgrades.pointIncreaser.scale2.div(E(0.9))
        player.upgrades.pointMultiplier.scale = player.upgrades.pointMultiplier.scale.div(E(0.9))
        player.upgrades.pointMultiplier.scale2 = player.upgrades.pointMultiplier.scale2.div(E(0.9))
        player.upgrades.pointBooster.scale = player.upgrades.pointBooster.scale.div(E(0.9))
        player.upgrades.pointBooster.scale2 = player.upgrades.pointBooster.scale2.div(E(0.9))
        player.rankTiers.tier.level = player.rankTiers.tier.level.add(E(1))
    }
}


function buyUpgrade(upgrade) {
    if (player.points.greaterThanOrEqualTo(player.upgrades[upgrade].cost)) {
        player.points = player.points.sub(player.upgrades[upgrade].cost)
        player.upgrades[upgrade].level = player.upgrades[upgrade].level.add(E(1))
        calculateCost(upgrade)
    }
}
function calculatePointGain() {
    let gain = player.upgrades.pointIncreaser.power.mul(player.upgrades.pointIncreaser.level).add(E(1))
    if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(7))) {
        gain = gain.mul(player.rankTiers.rank.level.add(E(1)).pow(E(2)))
        if (player.rankTiers.rank.level.greaterThanOrEqualTo(E(13))) {
            gain = gain.mul(E(3))
        }
    }
    if (player.rankTiers.tier.level.greaterThanOrEqualTo(E(2))) {
        gain = gain.pow(E(1.15))
    }
    return gain
}
function pointGain() {
    player.pointGain = calculatePointGain()
    player.points = player.points.add(
        player.pointGain.div(E(5)))
}
setInterval(updateText, 1000);
setInterval(pointGain, player.tickspeed);
