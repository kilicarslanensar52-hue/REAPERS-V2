const { EmbedBuilder } = require("discord.js");
const discordTranscripts = require("discord-html-transcripts");

const TRANSCRIPT_CHANNEL = "1521469900906827836";

module.exports = async (interaction) => {

    await interaction.deferReply();

    const transcript = await discordTranscripts.createTranscript(
        interaction.channel,
        {
            limit: -1,
            filename: `${interaction.channel.name}.html`,
            saveImages: true,
            poweredBy: false
        }
    );

    const logChannel = interaction.guild.channels.cache.get(TRANSCRIPT_CHANNEL);

    if (!logChannel) {
        return interaction.editReply("❌ Transcript kanalı bulunamadı.");
    }

    await logChannel.send({
        embeds: [
            new EmbedBuilder()
                .setColor("#7A3FFF")
                .setTitle("📄 Ticket Transcript")
                .addFields(
                    {
                        name: "📁 Ticket",
                        value: interaction.channel.name
                    },
                    {
                        name: "👮 Kapatan",
                        value: interaction.user.tag
                    }
                )
                .setTimestamp()
        ],
        files: [transcript]
    });

    await interaction.editReply("✅ Transcript gönderildi.\n🗑️ Ticket 5 saniye içinde silinecek.");

    setTimeout(async () => {
        try {
            await interaction.channel.delete();
        } catch (err) {
            console.error(err);
        }
    }, 5000);

};