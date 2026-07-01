const STAFF_ROLE = "1345114794104979527";

module.exports = async (interaction) => {

    if (!interaction.member.roles.cache.has(STAFF_ROLE)) {
        return interaction.reply({
            content: "❌ Bu butonu kullanamazsın.",
            ephemeral: true
        });
    }

    const modal = require("../modals/redModal");

    return modal(interaction);

};