const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("mazaretpanel")
        .setDescription("Mazeret panelini gönderir"),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setColor("#6B3FA0")
            .setTitle("📅 REAPERS Mazeret Sistemi")
            .setDescription(`
REAPERS yetkilileri için mazeret sistemine hoş geldiniz.

━━━━━━━━━━━━━━━━━━━━━━

📝 Mazeret oluşturmak için aşağıdaki butona basınız.

📌 Kabul edilen mazeretlerde otomatik **Mazeretli** rolü verilir.

━━━━━━━━━━━━━━━━━━━━━━

**Lütfen doğru bilgiler giriniz.**
            `)
            .setFooter({
                text: "REAPERS MANAGEMENT"
            })
            .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("mazaret")
                .setLabel("Mazeret Oluştur")
                .setEmoji("📝")
                .setStyle(ButtonStyle.Primary)
        );

        const channel = interaction.guild.channels.cache.get("1521275019353919558");

        await channel.send({
            embeds: [embed],
            components: [row]
        });

        await interaction.reply({
            content: "✅ Mazeret paneli gönderildi.",
            ephemeral: true
        });

    }
};