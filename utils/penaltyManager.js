const fs = require("fs");
const path = require("path");

const counterPath = path.join(__dirname, "../data/cezaCounter.json");
const penaltiesPath = path.join(__dirname, "../data/cezalar.json");

if (!fs.existsSync(counterPath)) {
    fs.writeFileSync(counterPath, JSON.stringify({ lastId: 0 }, null, 4));
}

if (!fs.existsSync(penaltiesPath)) {
    fs.writeFileSync(penaltiesPath, JSON.stringify({}, null, 4));
}

function readCounter() {
    try {
        return JSON.parse(fs.readFileSync(counterPath, "utf8"));
    } catch {
        return { lastId: 0 };
    }
}

function saveCounter(data) {
    fs.writeFileSync(counterPath, JSON.stringify(data, null, 4));
}

function readPenalties() {
    try {
        return JSON.parse(fs.readFileSync(penaltiesPath, "utf8"));
    } catch {
        return {};
    }
}

function savePenalties(data) {
    fs.writeFileSync(penaltiesPath, JSON.stringify(data, null, 4));
}

function nextPenaltyId() {

    const counter = readCounter();

    counter.lastId++;

    saveCounter(counter);

    return counter.lastId;

}

function formatPenaltyId(id) {
    return "#" + String(id).padStart(4, "0");
}

function addPenalty(userId, penalty) {

    const data = readPenalties();

    if (!data[userId]) {
        data[userId] = [];
    }

    data[userId].push(penalty);

    savePenalties(data);

}

function getPenalties(userId) {

    const data = readPenalties();

    return data[userId] || [];

}

function removePenalty(userId, id) {

    const data = readPenalties();

    if (!data[userId]) return false;

    data[userId] = data[userId].filter(x => x.id !== id);

    savePenalties(data);

    return true;

}

module.exports = {

    nextPenaltyId,
    formatPenaltyId,
    addPenalty,
    getPenalties,
    removePenalty

};