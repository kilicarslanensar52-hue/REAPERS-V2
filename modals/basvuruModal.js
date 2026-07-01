const {
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder
} = require("discord.js");

module.exports = async (interaction) => {

    const modal = new ModalBuilder()
        .setCustomId("basvuru_modal")
        .setTitle("REAPERS Başvurusu");

    const ooc = new TextInputBuilder()
        .setCustomId("ic")
        .setLabel("OOC İsim | Yaş")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const well = new TextInputBuilder()
        .setCustomId("illegal")
        .setLabel("5 Well Kill POV")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

    const neden = new TextInputBuilder()
        .setCustomId("neden")
        .setLabel("Neden REAPERS?")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

    const referans = new TextInputBuilder()
        .setCustomId("ooc")
        .setLabel("Referansın var mı?")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const diger = new TextInputBuilder()
        .setCustomId("diger")
        .setLabel("FiveM Saati / POV / Ekipler")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

    modal.addComponents(
        new ActionRowBuilder().addComponents(ooc),
        new ActionRowBuilder().addComponents(well),
        new ActionRowBuilder().addComponents(neden),
        new ActionRowBuilder().addComponents(referans),
        new ActionRowBuilder().addComponents(diger)
    );

    await interaction.showModal(modal);
};