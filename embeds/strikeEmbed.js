const {
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

const config = require("../config");
const progressBar = require("../utils/progressBar");

module.exports = (
    user,
    staff,
    reason,
    addedStrike,
    totalStrike,
    cezaId
) => {

    const embed = new EmbedBuilder()

        .setColor(config.bot.color)

        .setAuthor({
            name: "⚜️ REAPERS Moderasyon Sistemi",
            iconURL: config.bot.logo
        })

 .setDescription(
`# 🟢 AKTİF CEZA

> ✅ **${staff}** tarafından bir kullanıcıya strike uygulandı.

━━━━━━━━━━━━━━━━━━

👤 **Ceza Alan** » ${user}
🛡️ **Ceza Veren** » ${staff}
🏷️ **Ceza Türü** » \`STRIKE\`
⚠️ **Verilen Strike** » \`+${addedStrike}\`
📊 **Toplam Strike** » ${progressBar(totalStrike)} **${totalStrike}/5**
📝 **Sebep** » \`${reason}\`
🆔 **Ceza ID** » \`${cezaId}\`
`)
        

        
        .setFooter({
            text: config.bot.footer,
            iconURL: config.bot.logo
        })

        .setTimestamp();

    const buttons = new ActionRowBuilder()

        .addComponents(

            new ButtonBuilder()
                .setCustomId(`undoStrike_${user.id}_${cezaId}_${addedStrike}`)
                .setEmoji("🗑️")
                .setLabel("Geri Al")
                .setStyle(ButtonStyle.Danger),

            new ButtonBuilder()
                .setCustomId(`strikeHistory_${user.id}`)
                .setEmoji("📜")
                .setLabel("Geçmiş")
                .setStyle(ButtonStyle.Secondary),

            new ButtonBuilder()
                .setCustomId(`strikeInfo_${user.id}`)
                .setEmoji("📊")
                .setLabel("Bilgi")
                .setStyle(ButtonStyle.Primary)

        );

    return {
        embed,
        buttons
    };

};