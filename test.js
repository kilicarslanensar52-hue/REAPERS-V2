const penalty = require("./utils/penaltyManager");

const id = penalty.nextPenaltyId();

console.log(id);

console.log(penalty.formatPenaltyId(id));