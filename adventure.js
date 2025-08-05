const {totalTrailMiles, shortyTrail, 
    longRiver, longTrail, 
    totalRiverMiles, trailPriceLow, 
    trailPriceHigh, riverPriceLow, 
    riverPriceHigh, trailDetails, 
    riverDetails, shortyRiver} = require(("./functions.js"))

    const {trails, rivers} = require(("./data.js"))





console.log(`
    B J Ö R N ' S   W I L D N E R N E S S   A D V E N T U R E S
    ***********************************************************

                                                        ###
        ______                                         #o###
       /     /\     (              ______            #####o###
      /     /  \     )            /     /\          #o#\#|#/###
     /_____/----\_    (          /     /  \          ###\|/#o#
    '     '          ).         /_____/----\_         # }|{  #
   _ ___          O (:') o      '  '     '   '          }|{
  (@))_))        O ~/~~\~ o                             }|{
                  o     O                          ____/   \____
                     O
`)


console.log('***************************************************')
console.log('*****              T R A I L S                *****')
console.log('***************************************************')
const trailTotal = totalTrailMiles(trails)
console.log(`We service ${trailTotal} miles of wilderness trails across the US`)

const shortTrail = shortyTrail(trails)
console.log(`The shortest trail is ${shortTrail} kilometers`)

const longest = longTrail(trails)
console.log(`The longest trail is ${longest} kilometers`)

console.log('***************************************************')
console.log('*****              R I V E R S                *****')
console.log('***************************************************')

const riverTotal = totalRiverMiles (rivers)
console.log(`We service ${riverTotal} miles of wilderness trails across the US`)

const shortRiver = shortyRiver(rivers)
console.log(`The shortest trail is ${shortRiver} kilometers`)

const riverLongest = longRiver(rivers)
console.log(`The longest trail is ${riverLongest} kilometers`)

const cheapTrails = trailPriceLow(trails)
console.log(`\nBudget-friendly trails ($ Price):`)
for (const trail of cheapTrails) {
    console.log(`${trail.trailName}:`)
}
const expensiveTrails = trailPriceHigh(trails)
    console.log(`\nBudget-for-try-hards trails ($$$$ or more price)`)
        for (const trail of expensiveTrails) {
            console.log(`- ${trail.trailName}`)
        }
    
const cheapRivers = riverPriceLow(rivers)
console.log(`\nBudget-friendly rivers ($ Price):`)
for (const river of cheapRivers) {
    console.log(`${river.river}`)
}
const expensiveRivers = riverPriceHigh(rivers)
    console.log(`\nBudget-for-try-hards rivers ($$$$ or more price)`)
        for (const river of expensiveRivers) {
            console.log(`- ${river.river}`)
        }
console.log("\n")
console.log('TRAIL DETAILS:')
console.log("--------------------------------- ")
for (const trail of trails){
    const trailStuff = trailDetails(trail)
    console.log(trailStuff)
}
console.log("\n")
console.log('RIVER DETAILS:')
console.log("--------------------------------- ")

for (const river of rivers){
    const riverStuff = riverDetails(river)
    console.log(riverStuff)
}
