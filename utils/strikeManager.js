const fs = require("fs");
const path = require("path");

const strikePath = path.join(__dirname, "../data/strike.json");

// Dosya yoksa oluştur
if (!fs.existsSync(strikePath)) {
    fs.writeFileSync(strikePath, JSON.stringify({}, null, 4));
}

// JSON oku
function readData() {
    try {
        return JSON.parse(fs.readFileSync(strikePath, "utf8"));
    } catch {
        return {};
    }
}

// JSON yaz
function saveData(data) {
    fs.writeFileSync(strikePath, JSON.stringify(data, null, 4));
}

// Kullanıcı oluştur
function ensureUser(data, userId) {

    if (!data[userId]) {
        data[userId] = {
            strike: 0
        };
    }

}

// Strike getir
function getStrike(userId) {

    const data = readData();

    ensureUser(data, userId);

    return data[userId].strike;

}

// Strike ayarla
function setStrike(userId, amount) {

    const data = readData();

    ensureUser(data, userId);

    data[userId].strike = amount;

    saveData(data);

    return amount;

}

// Strike ekle
function addStrike(userId, amount) {

    const current = getStrike(userId);

    let total = current + amount;

    if (total > 5) total = 5;

    return setStrike(userId, total);

}

// Strike sil
function removeStrike(userId, amount) {

    const current = getStrike(userId);

    let total = current - amount;

    if (total < 0) total = 0;

    return setStrike(userId, total);

}

module.exports = {

    getStrike,
    setStrike,
    addStrike,
    removeStrike

};