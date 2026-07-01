module.exports = async (interaction) => {

    await interaction.reply({
        content: `📌 Ticket ${interaction.user} tarafından üstlenildi.`
    });

};