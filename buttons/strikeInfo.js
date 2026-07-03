const { EmbedBuilder } = require("discord.js");

const { getStrike } = require("../utils/strikeManager");
const { getPenalties } = require("../utils/penaltyManager");
const progressBar = require("../utils/progressBar");

module.exports = async (interaction) => {

    // Yetki
    if (!interaction.member.roles.cache.has("1480244541570154656")) {
        return interaction.reply({
            content: "❌ Bu işlemi kullanmaya yetkin yok.",
            ephemeral: true
        });
    }

    const userId = interaction.customId.split("_")[1];

    const member = await interaction.guild.members.fetch(userId);

    const strike = getStrike(userId);

    const penalties = getPenalties(userId);

    const embed = new EmbedBuilder()

        .setColor("#6B3FA0")

        .setTitle("📊 REAPERS Strike Bilgisi")

        .setThumbnail(member.user.displayAvatarURL())

        .addFields(

            {
                name: "👤 Kullanıcı",
                value: `${member}`,
                inline: true
            },

            {
                name: "📊 Strike",
                value: `${progressBar(strike)} **${strike}/5**`,
                inline: false
            },

            {
                name: "📜 Toplam Ceza",
                value: `${penalties.length}`,
                inline: true
            },

            {
                name: "🆔 Discord ID",
                value: member.id,
                inline: true
            }

        )

        .setFooter({

            text: "REAPERS • Never Fall"

        })

        .setTimestamp();

    return interaction.reply({

        embeds: [embed],

        ephemeral: true

    });

};