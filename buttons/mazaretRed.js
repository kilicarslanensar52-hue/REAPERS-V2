module.exports = async (interaction, userId) => {

    if (!interaction.member.roles.cache.has("1480244541570154656")) {
        return interaction.reply({
            content: "❌ Bunun için yetkin yok.",
            ephemeral: true
        });
    }

    const uye = await interaction.guild.members.fetch(userId);

    await interaction.update({
        content: `❌ ${uye} kullanıcısının mazereti reddedildi.`,
        embeds: interaction.message.embeds,
        components: []
    });

    const log = interaction.guild.channels.cache.get("1522560134302269440");

    if (log) {
        log.send(
            `❌ ${uye} kullanıcısının mazereti **${interaction.user.tag}** tarafından reddedildi.`
        );
    }

    try {
        await uye.send("❌ REAPERS mazeretin reddedildi.");
    } catch {}
};