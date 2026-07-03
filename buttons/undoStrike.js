const config = require("../config");

const {
    EmbedBuilder,
    ActionRowBuilder
} = require("discord.js");

const {
    updateStrikeRole
} = require("../utils/roleManager");

const {
    removeStrike
} = require("../utils/strikeManager");

const {
    removePenalty
} = require("../utils/penaltyManager");

module.exports = async (interaction) => {

    // Yetki
    if (!interaction.member.roles.cache.has(config.roles.staff)) {
        return interaction.reply({
            content: "❌ Bu işlemi yapmaya yetkin yok.",
            ephemeral: true
        });
    }

    const args = interaction.customId.split("_");

    const userId = args[1];
    const cezaId = Number(args[2]);
    const amount = Number(args[3]);

    const member = await interaction.guild.members.fetch(userId);

    // Strike düşür
    const totalStrike = removeStrike(userId, amount);

    // Strike rolünü güncelle
    await updateStrikeRole(member, totalStrike);

    // Ceza kaydını sil
    removePenalty(userId, cezaId);

    // Eski embed
    const oldEmbed = interaction.message.embeds[0];

    // Yeni embed
    const newEmbed = EmbedBuilder.from(oldEmbed)
        .setColor("#2ECC71")
        .setDescription(
            oldEmbed.description.replace(
                "🟢 **AKTİF CEZA**",
                "🔴 **GERİ ALINMIŞ CEZA**"
            ) +
            `

━━━━━━━━━━━━━━━━━━━━

✅ **Geri Alan Yetkili**
> ${interaction.user}

🕒 **Geri Alma Tarihi**
> <t:${Math.floor(Date.now() / 1000)}:F>`
        );

    // Butonları pasifleştir
    const row = ActionRowBuilder.from(interaction.message.components[0]);

    row.components.forEach(button => button.setDisabled(true));

    // Mesajı güncelle
    await interaction.update({
        embeds: [newEmbed],
        components: [row]
    });

};