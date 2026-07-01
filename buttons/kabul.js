const { EmbedBuilder } = require("discord.js");
const DUYURU_CHANNEL = "1521495239351861248";
const STAFF_ROLE = "1480244541570154656";
const REAPER_ROLE = "1445034085444620362";
const LOG_CHANNEL = "1521299899327451156";

module.exports = async (interaction) => {

    if (!interaction.member.roles.cache.has(STAFF_ROLE)) {
        return interaction.reply({
            content: "❌ Bu butonu kullanamazsın.",
            ephemeral: true
        });
    }

    const memberId = interaction.channel.topic;

    if (!memberId) {
        return interaction.reply({
            content: "❌ Başvuru sahibi bulunamadı.",
            ephemeral: true
        });
    }

    const member = await interaction.guild.members.fetch(memberId);

    // Rol ver
    await member.roles.add(REAPER_ROLE);
    const fs = require("fs");
const path = require("path");

const statsPath = path.join(__dirname, "../data/stats.json");

const stats = JSON.parse(
    fs.readFileSync(statsPath, "utf8")
);

stats.kabul++;

fs.writeFileSync(
    statsPath,
    JSON.stringify(stats, null, 2)
);
const duyuru = interaction.guild.channels.cache.get(DUYURU_CHANNEL);

if (duyuru) {

    const duyuruEmbed = new EmbedBuilder()
        .setColor("#6B3FA0")
        .setAuthor({
            name: "REAPERS MANAGEMENT"
        })
        .setTitle("🎉 REAPERS AİLESİNE HOŞ GELDİN")
        .setDescription(
            `💜 ${member}

Başvurun başarıyla **kabul edildi**.

Artık **REAPERS** ailesinin resmi bir üyesisin.

Aramıza hoş geldin! 🟣`
        )
        .setThumbnail(member.user.displayAvatarURL())
        .setImage("attachment://reapers.png")
        .setFooter({
            text: `Yetkili: ${interaction.user.tag}`
        })
        .setTimestamp();

    await duyuru.send({
        content: `${member}`,
        embeds: [duyuruEmbed],
        files: ["./assets/reapers.png"]
    });

}
    // DM gönder
    try {
        await member.send({
            embeds: [
                new EmbedBuilder()
                    .setColor("Green")
                    .setTitle("🎉 REAPERS")
                    .setDescription(
                        "Tebrikler! Başvurun **kabul edildi.**\n\nSunucuya giriş yapabilir ve yetkililerle iletişime geçebilirsin."
                    )
                    .setTimestamp()
            ]
        });
    } catch (err) {
        console.log("DM gönderilemedi.");
    }

    // Log
    const log = interaction.guild.channels.cache.get(LOG_CHANNEL);

    if (log) {
        await log.send({
            embeds: [
                new EmbedBuilder()
                    .setColor("Green")
                    .setTitle("✅ Başvuru Kabul Edildi")
                    .addFields(
                        {
                            name: "👤 Başvuran",
                            value: member.user.tag,
                            inline: true
                        },
                        {
                            name: "👮 Yetkili",
                            value: interaction.user.tag,
                            inline: true
                        },
                        {
                            name: "🎫 Ticket",
                            value: interaction.channel.name,
                            inline: false
                        }
                    )
                    .setTimestamp()
            ]
        });
    }

    // Ticket mesajını güncelle
    await interaction.update({
        embeds: [
            new EmbedBuilder()
                .setColor("Green")
                .setTitle("✅ Başvuru Kabul Edildi")
                .setDescription(
                    `👤 ${member}\n\n` +
                    `👮 Yetkili: ${interaction.user}\n\n` +
                    `🎉 REAPER rolü verildi.\n\n` +
                    `🗑️ Ticket 10 saniye sonra silinecek.`
                )
                .setTimestamp()
        ],
        components: []
    });

    // 10 saniye sonra ticketı sil
    setTimeout(async () => {
        try {
            await interaction.channel.delete();
        } catch (err) {
            console.error(err);
        }
    }, 10000);

};