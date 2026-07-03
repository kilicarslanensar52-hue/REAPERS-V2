const { EmbedBuilder } = require("discord.js");

module.exports = async (interaction) => {

    // Yetkili rolü
    if (!interaction.member.roles.cache.has("1480244541570154656")) {
        return interaction.reply({
            content: "❌ Bunun için yetkin yok.",
            ephemeral: true
        });
    }

    // Butondan kullanıcı ID'sini al
    const userId = interaction.customId.split("_")[2];

    const uye = await interaction.guild.members.fetch(userId);

    // Mazeretli rolü
    await uye.roles.add("1522046111454330880");
const bitisText = interaction.message.embeds[0].fields.find(
    x => x.name.includes("Bitiş")
).value;

const [gun, ay, yil] = bitisText.split(".");

const bitis = new Date(`${yil}-${ay}-${gun}T23:59:59`).toISOString();
    // Mesajı güncelle
    await interaction.update({
        embeds: [
            EmbedBuilder.from(interaction.message.embeds[0])
                .setColor("Green")
                .setFooter({
                    text: `✅ ${interaction.user.tag} tarafından kabul edildi`
                })
        ],
        components: []
    });

    // Log kanalı
    const log = interaction.guild.channels.cache.get("1522560134302269440");

    if (log) {
        await log.send({
            embeds: [
                new EmbedBuilder()
                    .setColor("Green")
                    .setTitle("✅ Mazeret Kabul Edildi")
                    .addFields(
                        {
                            name: "Kullanıcı",
                            value: `${uye}`,
                            inline: true
                        },
                        {
                            name: "Yetkili",
                            value: `${interaction.user}`,
                            inline: true
                        }
                    )
                    .setTimestamp()
            ]
        });
    }

    try {
        await uye.send("✅ REAPERS mazeretin kabul edildi. İyi istirahatler.");
    } catch (err) {}
};