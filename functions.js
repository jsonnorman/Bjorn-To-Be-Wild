

// Get the sum of all trail miles
const totalTrailMiles = (trails) => {
    let total = 0
    for (const trail of trails) {
        total += trail.length
    }

    return Math.ceil(total)
}

// Get the shortest of all trails
const shortyTrail = (trailArray) => {
    let shortest = trailArray[0].length
    for (const trail of trailArray) {
        if(trail.length < shortest) {
            shortest = trail.length
        }
    }

    return shortest
}

// Get the longest of all trails
const longTrail = (allTrails) => {
    let longest = 0
    for (const trail of allTrails) {
        if(trail.length > longest) {
            longest = trail.length
        }
    }

    return longest
}

// Get the sum of all rivers miles
const totalRiverMiles = (rivers) => {
    let riversTotal = 0
    for (const river of rivers) {
        riversTotal += river.length
    }
    return riversTotal
}
//Get the shortest of all rivers

const shortyRiver = (riverArray) => {
    let shortest = riverArray[0].length
    for (const river of riverArray) {
        if (river.length < shortest ) {
            shortest = river.length
        }
    }
    return shortest
}

//Get the longest of all rivers

const longRiver = (allRivers) => {
    let riverLongest = 0
    for (const river of allRivers) {
        if(river.length > riverLongest) {
            riverLongest = river.length
        }
    }
    return riverLongest
}


const trailPriceLow = (lowArray) => {
        const lowPriceArray = []
    for(const trails of lowArray) {
        if (trails.price === "$") {
            lowPriceArray.push(trails)
        }
    }
    return lowPriceArray
}


const trailPriceHigh = (highArray) => {
    const highestPrice = []
    for (const trails of highArray) {
        if (trails.price.length >= 4) {
            highestPrice.push(trails)
        }
    }
    return highestPrice
}

// const loopPricesArray = ()


const riverPriceLow = (riverLowArray) => {
        const riverLowPriceArray = []
    for(const rivers of riverLowArray) {
        if (rivers.price === "$") {
            riverLowPriceArray.push(rivers)
        }
    }
    return riverLowPriceArray
}


const riverPriceHigh = (riverHighArray) => {
    const riverHighestPrice = []
    for (const rivers of riverHighArray) {
        if (rivers.price.length >= 4) {
            riverHighestPrice.push(rivers)
        }
    }
    return riverHighestPrice
}

const trailDetails = (trails) => {
    allTrailDetails =  `${trails.trailName} starts at ${trails.latitude} and is ${trails.length} kilometers long. The highlighted plant for the trip is ${trails.plantHighlight} \n.`
    return allTrailDetails
}


const riverDetails = (river) => {
    allRiverDetails =  `${river.river} starts at ${river.latitude} and is ${river.length} kilometers long. The unique fish on this river is ${river.uniqueFish} \n.`
    return allRiverDetails
}

module.exports = { 
    totalTrailMiles, shortyTrail, 
    longRiver, longTrail, 
    totalRiverMiles, trailPriceLow, 
    trailPriceHigh, riverPriceLow, 
    riverPriceHigh, trailDetails, 
    riverDetails, shortyRiver
}