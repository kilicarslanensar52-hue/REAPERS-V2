const {
    SlashCommandBuilder,
    EmbedBuilder
} = require("discord.js");

const fs = require("fs");
const path = require("path");

module.exports = {

    data: new SlashCommandBuilder()
        .setName("istatistik")
        .setDescription("REAPERS başvuru istatistikleri"),

    async execute(interaction) {

        const stats = JSON.parse(
            fs.readFileSync(
                path.join(__dirname, "../data/stats.json"),
                "utf8"
            )
        );

        const aktifTicket = interaction.guild.channels.cache.filter(c =>
            c.parentId === "1521275469683494912"
        ).size;

        const embed = new EmbedBuilder()
            .setColor("#6B3FA0")
            .setTitle("📊 REAPERS İSTATİSTİKLERİ")
            .addFields(
                {
                    name: "📥 Toplam Başvuru",
                    value: `${stats.basvuru}`,
                    inline: true
                },
                {
                    name: "✅ Kabul",
                    value: `${stats.kabul}`,
                    inline: true
                },
                {
                    name: "❌ Red",
                    value: `${stats.red}`,
                    inline: true
                },
                {
                    name: "📂 Aktif Ticket",
                    value: `${aktifTicket}`,
                    inline: false
                }
            )
            .setFooter({
                text: "REAPERS MANAGEMENT"
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed]
        });

    }

};