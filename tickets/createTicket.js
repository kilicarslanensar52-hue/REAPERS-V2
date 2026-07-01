const fs = require("fs");
const path = require("path");

const {
    PermissionFlagsBits,
    ChannelType,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

module.exports = async (interaction) => {

    const guild = interaction.guild;
    const counterPath = path.join(__dirname, "../ticketCounter.json");
console.log(counterPath);
const counter = JSON.parse(
    fs.readFileSync(counterPath, "utf8")
);

counter.ticket++;

fs.writeFileSync(
    counterPath,
    JSON.stringify(counter, null, 2)
);

const ticketNumber = String(counter.ticket).padStart(3, "0");
    const member = interaction.member;

    // Aynı kişinin açık ticketı var mı?
    const existingTicket = guild.channels.cache.find(channel =>
        channel.parentId === "1521275469683494912" &&
        channel.topic === member.id
    );

    if (existingTicket) {
        return interaction.reply({
            content: `❌ Zaten açık bir başvurun bulunuyor!\n${existingTicket}`,
            ephemeral: true
        });
    }

   

    // Modal verileri
    const ooc = interaction.fields.getTextInputValue("ic");
    const well = interaction.fields.getTextInputValue("illegal");
    const neden = interaction.fields.getTextInputValue("neden");
    const referans = interaction.fields.getTextInputValue("ooc");
    const diger = interaction.fields.getTextInputValue("diger");
const statsPath = path.join(__dirname, "../data/stats.json");

const stats = JSON.parse(
    fs.readFileSync(statsPath, "utf8")
);

stats.basvuru++;

fs.writeFileSync(
    statsPath,
    JSON.stringify(stats, null, 2)
);
    // Ticket oluştur
    const channel = await guild.channels.create({
        name: `reapers-${ticketNumber}`,
        type: ChannelType.GuildText,
        parent: "1521275469683494912",

        permissionOverwrites: [
            {
                id: guild.roles.everyone.id,
                deny: [PermissionFlagsBits.ViewChannel]
            },
            {
                id: member.id,
                allow: [
                    PermissionFlagsBits.ViewChannel,
                    PermissionFlagsBits.SendMessages,
                    PermissionFlagsBits.ReadMessageHistory
                ]
            },
            {
                id: "1480244541570154656",
                allow: [
                    PermissionFlagsBits.ViewChannel,
                    PermissionFlagsBits.SendMessages,
                    PermissionFlagsBits.ReadMessageHistory,
                    PermissionFlagsBits.ManageMessages,
                    PermissionFlagsBits.AttachFiles
                ]
            }
        ]
    });

    await channel.setTopic(member.id);
        const embed = new EmbedBuilder()
        .setColor("#6B3FA0")
        .setTitle("📝 REAPERS Başvurusu")
        .setImage("attachment://banner.png")
        .addFields(
            {
                name: "👤 OOC İsim | Yaş",
                value: ooc
            },
            {
                name: "🎥 5 Well Kill POV",
                value: well
            },
            {
                name: "💜 Neden REAPERS?",
                value: neden
            },
            {
                name: "👥 Referansın Var mı?",
                value: referans
            },
            {
                name: "🎮 FiveM Saati / 2 Otoban-Bölge POV / Well'de Oynadığın Ekipler",
                value: diger
            }
        )
        .setFooter({
            text: `Başvuran: ${member.user.tag}`,
            iconURL: member.user.displayAvatarURL()
        })
        .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
        .setCustomId("kabul")
        .setLabel("Kabul")
        .setEmoji("✅")
        .setStyle(ButtonStyle.Success),

    new ButtonBuilder()
        .setCustomId("red")
        .setLabel("Red")
        .setEmoji("❌")
        .setStyle(ButtonStyle.Danger),

    new ButtonBuilder()
        .setCustomId("claim")
        .setLabel("Üstlen")
        .setEmoji("🙋")
        .setStyle(ButtonStyle.Primary),

    new ButtonBuilder()
        .setCustomId("kapat")
        .setLabel("Kapat")
        .setEmoji("🔒")
        .setStyle(ButtonStyle.Secondary)
);

   await channel.send({
    content: `<@${member.id}> <@&1480244541570154656>`,
    embeds: [embed],
    components: [row],
    files: ["./assets/banner.png"]
});

    await interaction.reply({
        content: `✅ Başvurun başarıyla oluşturuldu! ${channel}`,
        ephemeral: true
    });

};