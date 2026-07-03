const {
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder
} = require("discord.js");

module.exports = async (interaction) => {

    const modal = new ModalBuilder()
        .setCustomId("mazaret_modal")
        .setTitle("REAPERS Mazeret Formu");

    const baslangic = new TextInputBuilder()
        .setCustomId("baslangic")
        .setLabel("Mazeret Başlangıç Tarihi")
        .setPlaceholder("Örn: 03.07.2026")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const bitis = new TextInputBuilder()
        .setCustomId("bitis")
        .setLabel("Mazeret Bitiş Tarihi")
        .setPlaceholder("Örn: 05.07.2026")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const sebep = new TextInputBuilder()
        .setCustomId("sebep")
        .setLabel("Mazeret Sebebi")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

    modal.addComponents(
        new ActionRowBuilder().addComponents(baslangic),
        new ActionRowBuilder().addComponents(bitis),
        new ActionRowBuilder().addComponents(sebep)
    );

    await interaction.showModal(modal);

};