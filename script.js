function E(x) {return new Decimal(x)}
function upd(x,y) {document.getElementById(x).innerText = y}


let player = {
    points: E(10),
    pointGain: E(1),
}
let upgrades = {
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
};
let rankTiers = {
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
}
let rankTierBenefits = {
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
let tickspeed = 1000

function calculateCost(upgrade) {
    if (!(upgrades[upgrade].level.equals(E(0)))) {
    let currentCost = upgrades[upgrade].cost
    let mult = upgrades[upgrade].scale
    let level = upgrades[upgrade].level.mul(upgrades[upgrade].scale2)
    mult = mult.add(level)
    upgrades[upgrade].cost = currentCost.mul(mult) }
}

function calculatePower(upgrade) {
    if (upgrades[upgrade] == upgrades.pointIncreaser) {
        if (rankTiers.rank.level.greaterThanOrEqualTo(E(3))) {
            let selfboost = upgrades.pointIncreaser.level.div(E(5))
            return upgrades.pointMultiplier.power.mul(upgrades.pointMultiplier.level).add(selfboost).add(E(1))
        } else {
            return upgrades.pointMultiplier.power.mul(upgrades.pointMultiplier.level).add(E(1))
        }
    }
    else if (upgrades[upgrade] == upgrades.pointMultiplier) {
        if (rankTiers.rank.level.greaterThanOrEqualTo(E(4))) {
            let selfboost = upgrades.pointMultiplier.level.div(E(10))
            return upgrades.pointBooster.power.mul(upgrades.pointBooster.level).add(selfboost).add(E(1))
        } else {
            return upgrades.pointBooster.power.mul(upgrades.pointBooster.level).add(E(1))
        }
    }
    else if (upgrades[upgrade] == upgrades.pointBooster) {
        if (rankTiers.rank.level.greaterThanOrEqualTo(E(5))) {
            let selfboost = upgrades.pointBooster.level.div(E(20))
            return selfboost.add(E(1))
        } else {
            return E(1)
        }
}
}

function calculateRankTier(rank) {
    if (rank == "rank" && rankTiers.rank.level.equals(1)) {
         rankTiers.rank.cost = 100
    }
    else if (rank == "tier" && rankTiers.tier.level.equals(1)) {
        rankTiers.tier.cost = 14
    }
    else {
        let currentCost = rankTiers[rank].cost
        let level = rankTiers[rank].level.mul(rankTiers[rank].scale2)
        let mult = rankTiers[rank].scale.add(level)
        let calculatedCost = currentCost.mul(mult)
        if (rankTiers.tier.level.greaterThanOrEqualTo(1) && rank=="rank") {
            calculatedCost = calculatedCost.mul(0.8)
        }
        rankTiers[rank].cost = calculatedCost
     }
    }

function rankBenefit(rank) {
    switch (true) {
        case (rank.equals(E(0))):
            return rankTierBenefits.rank["1"];
        case (rank.equals(E(1))):
            return rankTierBenefits.rank["2"];
        case (rank.equals(E(2))):
            return rankTierBenefits.rank["3"];
        case (rank.equals(E(3))):
            return rankTierBenefits.rank["4"];
        case (rank.equals(E(4))):
            return rankTierBenefits.rank["5"];
        case (rank.equals(E(5))):
            return rankTierBenefits.rank["6"];
        case (rank.equals(E(6))):
            return rankTierBenefits.rank["7"];
        case (rank.greaterThanOrEqualTo(E(7)) && rank.lessThan(E(13))):
            return rankTierBenefits.rank["13"];
        case (rank.greaterThanOrEqualTo(E(13))):
            document.getElementById("rank-benefit-text").hidden = true
    }
}

function tierBenefit(tier) {
    switch (true) {
        case (tier.equals(E(0))):
            return rankTierBenefits.tier["1"]
        case (tier.equals(E(1))):
            return rankTierBenefits.tier["2"]
    }
}

function updateText () {
    upd("rank-value", rankTiers.rank.level)
    upd("tier-value",rankTiers.tier.level)
    upd("point-count", player.points)
    upd("point-gain", player.pointGain)
    upd("rank-cost", rankTiers.rank.cost)
    upd("tier-cost", rankTiers.tier.cost)
    upd("rank-benefit-number", rankBenefit(rankTiers.rank.level)[0])
    upd("rank-benefit-effect", rankBenefit(rankTiers.rank.level)[1])
    upd("tier-benefit-number", tierBenefit(rankTiers.tier.level)[0])
    upd("tier-benefit-effect", tierBenefit(rankTiers.tier.level)[1])
    upd("point-increaser-cost", upgrades.pointIncreaser.cost)

    if (rankTiers.rank.level.greaterThanOrEqualTo(E(1))) {
        document.getElementById("point-upgrades").hidden = false
        document.getElementById("point-increaser").hidden = false
        if (rankTiers.rank.level.greaterThanOrEqualTo(E(2))) {
            document.getElementById("point-multiplier").hidden = false
            if (rankTiers.rank.level.greaterThanOrEqualTo(E(3))) {
                document.getElementById("point-booster").hidden = false
            }
    }
}

    upd("point-multiplier-cost", upgrades.pointMultiplier.cost)
    upd("point-booster-cost", upgrades.pointIncreaser.cost)
    upd("point-increaser-power", calculatePower("pointIncreaser"))
    upd("point-multiplier-power", calculatePower("pointMultiplier"))
    upd("point-booster-power", calculatePower("pointBooster"))
}

function rankUp (force) {
    if (force==true) {
        player.points = E(0)
        upgrades.pointIncreaser.level = E(0)
        upgrades.pointMultiplier.level = E(0)
        upgrades.pointBooster.level = E(0)
    }
    else {
    if (player.points.greaterThanOrEqualTo(rankTiers.rank.cost)) {
        player.points = E(0)
        upgrades.pointIncreaser.level = E(0)
        upgrades.pointMultiplier.level = E(0)
        upgrades.pointBooster.level = E(0)
        rankTiers.rank.level = rankTiers.rank.level.add(E(1))
        switch (true) {
            case (rankTiers.rank.level.equals(E(2))):
                upgrades.pointIncreaser.scale = upgrades.pointIncreaser.scale.mul(E(0.9))
                upgrades.pointIncreaser.scale2 = upgrades.pointIncreaser.scale2.mul(E(0.9))
                break;
            case (rankTiers.rank.level.equals(E(3))):
                upgrades.pointMultiplier.scale = upgrades.pointMultiplier.scale.mul(E(0.9))
                upgrades.pointMultiplier.scale2 = upgrades.pointMultiplier.scale2.mul(E(0.9))
                break;
            case (rankTiers.rank.level.equals(E(4))):
                upgrades.pointBooster.scale = upgrades.pointBooster.scale.mul(E(0.9))
                upgrades.pointBooster.scale2 = upgrades.pointBooster.scale2.mul(E(0.9))
        }
        calculateRankTier("rank")
    } }
}

function tierUp () {
    if (rankTiers.level.greaterThanOrEqualTo(rankTiers.tier.cost)) {
        rankUp(true)
        rankTiers.rank.level = E(0)
        rankTiers.rank.cost = E(10)
        upgrades.pointIncreaser.scale = upgrades.pointIncreaser.scale.div(0.9)
        upgrades.pointIncreaser.scale2 = upgrades.pointIncreaser.scale2.div(0.9)
        upgrades.pointMultiplier.scale = upgrades.pointMultiplier.scale.div(0.9)
        upgrades.pointMultiplier.scale2 = upgrades.pointMultiplier.scale2.div(0.9)
        upgrades.pointBooster.scale = upgrades.pointBooster.scale.div(0.9)
        upgrades.pointBooster.scale2 = upgrades.pointBooster.scale2.div(0.9)
        rankTiers.tier.level = rankTiers.tier.level.add(E(1))
    }
}


function buyUpgrade(upgrade) {
    if (player.points.greaterThanOrEqualTo(upgrades[upgrade].cost)) {
        player.points = player.points.sub(upgrades[upgrade].cost)
        upgrades[upgrade].level = upgrades[upgrade].level.add(E(1))
        calculateCost(upgrade)
    }
}
function calculatePointGain() {
    let gain = upgrades.pointIncreaser.power.mul(upgrades.pointIncreaser.level).add(E(1))
    if (rankTiers.rank.level.greaterThanOrEqualTo(E(7))) {
        gain = gain.mul(rankTiers.rank.level.add(E(1)).pow(E(2)))
        if (rankTiers.rank.level.greaterThanOrEqualTo(E(13))) {
            gain = gain.mul(E(3))
        }
    }
    if (rankTiers.tier.level.greaterThanOrEqualTo(2)) {
        gain = gain.pow(E(1.15))
    }
    return gain}
function pointGain() {
    player.pointGain = calculatePointGain()
    player.points = player.points.add(player.pointGain)
}
setInterval(updateText, tickspeed);
setInterval(pointGain, tickspeed);
