const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    AttachmentBuilder
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("panel")
        .setDescription("REAPERS başvuru panelini gönderir"),

    async execute(interaction) {

        const logo = new AttachmentBuilder("./assets/reapers.png", {
            name: "reapers.png"
        });

        const embed = new EmbedBuilder()
            .setColor("#6B3FA0")
            .setAuthor({
                name: "REAPERS MANAGEMENT"
            })
            .setTitle("🟣 REAPERS BAŞVURU SİSTEMİ")
            .setImage("attachment://reapers.png")
            .setDescription(`
REAPERS ailesine katılmak istiyorsan aşağıdaki **Başvuru Yap** butonuna tıklayarak başvurunu oluşturabilirsin.

━━━━━━━━━━━━━━━━━━━━━━

📋 **Başvuru Şartları**

🔹 +17 OOC
🔹 İnce ses yasaktır.
🔹 Mikrofon zorunludur.
🔹 Well RP bilgisi gereklidir.
🔹 Kuralları kabul etmiş olmalısın.

━━━━━━━━━━━━━━━━━━━━━━

📌 **Başvuru Formunda Sorulacaklar**

👤 OOC İsim | Yaş
🎥 5 Well Kill POV
💜 Neden REAPERS?
👥 Referansın var mı?
🎮 FiveM Saati
🛣️ 2 Otoban / Bölge POV
🏴 Well'de oynadığın ekipler

━━━━━━━━━━━━━━━━━━━━━━

**Aşağıdaki butona tıklayarak başvurunu oluşturabilirsin.**
`)
            .setFooter({
                text: "REAPERS • Başvuru Sistemi"
            })
            .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("basvuru")
                .setLabel("Başvuru Yap")
                .setEmoji("📥")
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.reply({
            embeds: [embed],
            components: [row],
            files: [logo]
        });

    }
};