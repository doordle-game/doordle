const srng = createMulberry32(getDailySeed());

function getDailySeed(date = new Date()) 
{
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return Number(`${year}${month}${day}`);
}

function createMulberry32(seed) 
{
    let state = seed >>> 0;
    return function () {
        state |= 0;
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function getRandomInt(min, max) 
{
    return Math.floor(srng() * (max - min + 1)) + min;
}

function getYesterday(min, max) 
{
    let yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    let ysrng = createMulberry32(getDailySeed(yesterday));

    return Math.floor(ysrng() * (max - min + 1) + min);
}

function getNextYears(min, max, addedYears) 
{
    let nextyear = new Date();
    nextyear.setFullYear(nextyear.getFullYear() + addedYears * 100);

    let nysrng = createMulberry32(getDailySeed(nextyear));

    return Math.floor(nysrng() * (max - min + 1) + min);
}
