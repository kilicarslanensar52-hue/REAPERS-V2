const {
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder
} = require("discord.js");

module.exports = async (interaction) => {

    const modal = new ModalBuilder()
        .setCustomId("red_modal")
        .setTitle("Başvuruyu Reddet");

    const sebep = new TextInputBuilder()
        .setCustomId("sebep")
        .setLabel("Red Sebebi")
        .setStyle(TextInputStyle.Paragraph)
        .setPlaceholder("Başvuruyu neden reddediyorsun?")
        .setRequired(true);

    modal.addComponents(
        new ActionRowBuilder().addComponents(sebep)
    );

    await interaction.showModal(modal);

};