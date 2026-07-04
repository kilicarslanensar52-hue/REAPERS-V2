require("dotenv").config();

const {
    Client,
    GatewayIntentBits,
    Collection,
    EmbedBuilder
} = require("discord.js");

const fs = require("fs");
const path = require("path");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();

// Komutları Yükle
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    client.commands.set(command.data.name, command);
}

// Bot Hazır
client.once("clientReady", () => {
    setInterval(async () => {

    const fs = require("fs");
    const path = require("path");

    const mazeretPath = path.join(__dirname, "./data/mazeret.json");

    if (!fs.existsSync(mazeretPath)) return;

    const mazeretler = JSON.parse(
        fs.readFileSync(mazeretPath, "utf8")
    );

    for (const userId of Object.keys(mazeretler)) {

        const data = mazeretler[userId];

        const bugun = new Date();

        const bitis = new Date(data.bitis);

        if (bugun >= bitis) {

            for (const guild of client.guilds.cache.values()) {

                try {

                    const uye = await guild.members.fetch(userId);

                    if (uye.roles.cache.has(data.role)) {
                        await uye.roles.remove(data.role);
                    }

                    const log = guild.channels.cache.get("1522560134302269440");

                    if (log) {
                        log.send(`⏰ ${uye} kullanıcısının mazereti sona erdi ve rolü kaldırıldı.`);
                    }

                } catch {}

            }

            delete mazeretler[userId];

        }

    }

    fs.writeFileSync(
        mazeretPath,
        JSON.stringify(mazeretler, null, 2)
    );

}, 60000);
    console.clear();
    console.log("=================================");
    console.log("🟣 REAPERS MANAGEMENT BOT");
    console.log(`🤖 ${client.user.tag}`);
    console.log("✅ Bot Başarıyla Açıldı");
    console.log("=================================");
});

// Etkileşimler
client.on("interactionCreate", async (interaction) => {

    console.log(
        "Interaction:",
        interaction.type,
        interaction.customId || interaction.commandName
    );

    // Slash Komutları
    if (interaction.isChatInputCommand()) {

        const command = client.commands.get(interaction.commandName);

        if (!command) return;

        try {
            await command.execute(interaction);
        } catch (err) {
            console.error(err);
        }

        return;
    }

    // Butonlar
  // Butonlar
if (interaction.isButton()) {

    if (interaction.customId === "basvuru") {
        try {
            const modal = require("./modals/basvuruModal");
            await modal(interaction);
        } catch (err) {
            console.error(err);
        }
        return;
    }

    if (interaction.customId === "mazaret") {
        try {
            const modal = require("./modals/mazaretModal");
            await modal(interaction);
        } catch (err) {
            console.error(err);
        }
        return;
    }
if (interaction.customId.startsWith("strikeHistory_")) {

    const history = require("./buttons/strikeHistory");

    return history(interaction);

}
if (interaction.customId.startsWith("strikeInfo_")) {

    const info = require("./buttons/strikeInfo");

    return info(interaction);

}
    if (interaction.customId === "kabul") {
        const kabul = require("./buttons/kabul");
        return kabul(interaction);
    }

    if (interaction.customId === "red") {
        const red = require("./buttons/red");
        return red(interaction);
    }

    if (interaction.customId === "claim") {
        const claim = require("./buttons/claim");
        return claim(interaction);
    }
    if (interaction.customId.startsWith("undoStrike_")) {

    const undoStrike = require("./buttons/undoStrike");

    return undoStrike(interaction);

}
if (interaction.customId.startsWith("mazaret_kabul_")) {
        const kabul = require("./buttons/mazaretKabul");
        return kabul(interaction);
    }

    if (interaction.customId.startsWith("mazaret_red_")) {
        const red = require("./buttons/mazaretRed");
        return red(interaction);
    }
    if (interaction.customId === "kapat") {
        const kapat = require("./buttons/kapat");
        return kapat(interaction);
    }

    return;
}
 
    // Modallar
    if (interaction.isModalSubmit()) {
// Mazeret Modalı
const fs = require("fs");
const path = require("path");

const mazeretPath = path.join(__dirname, "./data/mazeret.json");

const mazeretler = JSON.parse(
    fs.readFileSync(mazeretPath, "utf8")
);

if (mazeretler[interaction.user.id]) {
    return interaction.reply({
        content: "❌ Zaten aktif bir mazeretin bulunuyor.",
        ephemeral: true
    });
}
if (interaction.customId === "mazaret_modal") {
    const baslangic = interaction.fields.getTextInputValue("baslangic");
const bitis = interaction.fields.getTextInputValue("bitis");
const sebep = interaction.fields.getTextInputValue("sebep");
function tarihDonustur(tarih) {

    const regex = /^(\d{2})\.(\d{2})\.(\d{4})$/;

    if (!regex.test(tarih)) return null;

    const [, gun, ay, yil] = tarih.match(regex);

    return new Date(`${yil}-${ay}-${gun}T23:59:59`);
}

const baslangicTarih = tarihDonustur(baslangic);
const bitisTarih = tarihDonustur(bitis);

if (!baslangicTarih || !bitisTarih) {
    return interaction.reply({
        content: "❌ Tarih formatı **GG.AA.YYYY** olmalıdır.\n\nÖrnek: **05.07.2026**",
        ephemeral: true
    });
}

if (bitisTarih < baslangicTarih) {
    return interaction.reply({
        content: "❌ Bitiş tarihi başlangıç tarihinden önce olamaz.",
        ephemeral: true
    });
}
    const {
        EmbedBuilder,
        ActionRowBuilder,
        ButtonBuilder,
        ButtonStyle
    } = require("discord.js");

    const kanal = interaction.guild.channels.cache.get("1522561323597168670");

    const embed = new EmbedBuilder()
        .setColor("#6B3FA0")
        .setTitle("📅 Yeni Mazeret Başvurusu")
        .addFields(
            {
                name: "👤 Kullanıcı",
                value: `${interaction.user}`,
                inline: false
            },
            {
                name: "🕒 Başlangıç",
                value: interaction.fields.getTextInputValue("baslangic"),
                inline: true
            },
            {
                name: "🕒 Bitiş",
                value: interaction.fields.getTextInputValue("bitis"),
                inline: true
            },
            {
                name: "📝 Sebep",
                value: interaction.fields.getTextInputValue("sebep"),
                inline: false
            }
        )
        .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId(`mazaret_kabul_${interaction.user.id}`)
            .setLabel("Kabul")
            .setEmoji("✅")
            .setStyle(ButtonStyle.Success),

        new ButtonBuilder()
            .setCustomId(`mazaret_red_${interaction.user.id}`)
            .setLabel("Red")
            .setEmoji("❌")
            .setStyle(ButtonStyle.Danger)
    );

    await kanal.send({
        embeds: [embed],
        components: [row]
    });

    return interaction.reply({
        content: "✅ Mazeretin yetkililere gönderildi.",
        ephemeral: true
    });
}
        // Başvuru Modalı
        if (interaction.customId === "basvuru_modal") {

            const createTicket = require("./tickets/createTicket");

            try {
                await createTicket(interaction);
            } catch (err) {
                console.error(err);

                if (!interaction.replied && !interaction.deferred) {
                    await interaction.reply({
                        content: "❌ Bir hata oluştu.",
                        ephemeral: true
                    });
                }
            }

            return;
        }

        // Red Modalı
        if (interaction.customId === "red_modal") {

            const memberId = interaction.channel.topic;

            const member = await interaction.guild.members.fetch(memberId);

            const reason = interaction.fields.getTextInputValue("sebep");
const statsPath = path.join(__dirname, "./data/stats.json");

const stats = JSON.parse(
    fs.readFileSync(statsPath, "utf8")
);

stats.red++;

fs.writeFileSync(
    statsPath,
    JSON.stringify(stats, null, 2)
);
            try {

                await member.send({
                    embeds: [
                        new EmbedBuilder()
                            .setColor("Red")
                            .setTitle("❌ REAPERS Başvurun Reddedildi")
                            .setDescription(`**Sebep:**\n${reason}`)
                    ]
                });

            } catch {}

            const log = interaction.guild.channels.cache.get("1521299899327451156");

            if (log) {

                log.send({
                    embeds: [
                        new EmbedBuilder()
                            .setColor("Red")
                            .setTitle("📋 Başvuru Reddedildi")
                            .addFields(
                                {
                                    name: "Başvuran",
                                    value: member.user.tag
                                },
                                {
                                    name: "Yetkili",
                                    value: interaction.user.tag
                                },
                                {
                                    name: "Sebep",
                                    value: reason
                                }
                            )
                            .setTimestamp()
                    ]
                });

            }

            await interaction.reply({
                content: `❌ Başvuru reddedildi.\n\n**Sebep:** ${reason}\n\n🗑️ Ticket 10 saniye sonra silinecek.`,
                ephemeral: false
            });

            setTimeout(() => {
                interaction.channel.delete().catch(() => {});
            }, 10000);

            return;
        }

    }

});

client.login(process.env.TOKEN);