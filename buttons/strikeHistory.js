const {
    EmbedBuilder
} = require("discord.js");

const {
    getPenalties,
    formatPenaltyId
} = require("../utils/penaltyManager");

module.exports = async (interaction) => {

    // Yetki kontrolü
    if (!interaction.member.roles.cache.has("1480244541570154656")) {
        return interaction.reply({
            content: "❌ Bu işlemi kullanmaya yetkin yok.",
            ephemeral: true
        });
    }

    const userId = interaction.customId.split("_")[1];

    const cezalar = getPenalties(userId);

    if (cezalar.length === 0) {
        return interaction.reply({
            content: "❌ Bu kullanıcının ceza geçmişi bulunamadı.",
            ephemeral: true
        });
    }

    const text = cezalar
        .map(c => {
            return [
                `🆔 ${formatPenaltyId(c.id)}`,
                `➕ ${c.strike} Strike`,
                `📝 ${c.reason}`,
                `━━━━━━━━━━━━━━`
            ].join("\n");
        })
        .join("\n");

    const embed = new EmbedBuilder()
        .setColor("#6B3FA0")
        .setTitle("📜 REAPERS Ceza Geçmişi")
        .setDescription(text)
        .setFooter({
            text: "REAPERS • Never Fall"
        })
        .setTimestamp();

    await interaction.reply({
        embeds: [embed],
        ephemeral: true
    });

};