const {
    SlashCommandBuilder
} = require("discord.js");

const config = require("../config");

const strikeEmbed = require("../embeds/strikeEmbed");

const {
    addStrike
} = require("../utils/strikeManager");

const {
    updateStrikeRole
} = require("../utils/roleManager");

const {
    nextPenaltyId,
    formatPenaltyId,
    addPenalty
} = require("../utils/penaltyManager");

module.exports = {

    data: new SlashCommandBuilder()

        .setName("uyari")
        .setDescription("Kullanıcıya strike verir.")

        .addUserOption(option =>
            option
                .setName("kullanici")
                .setDescription("Strike verilecek kullanıcı")
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName("sebep")
                .setDescription("Strike sebebi")
                .setRequired(true)
        )

        .addStringOption(option =>
            option
                .setName("strike")
                .setDescription("Kaç Strike?")
                .setRequired(true)

                .addChoices(
                    { name: "1 Strike", value: "1" },
                    { name: "2 Strike", value: "2" },
                    { name: "3 Strike", value: "3" },
                    { name: "4 Strike", value: "4" },
                    { name: "5 Strike", value: "5" }
                )
        ),

    async execute(interaction) {

        try {

            // Yetki kontrolü
            if (!interaction.member.roles.cache.has(config.roles.staff)) {
                return interaction.reply({
                    content: "❌ Bu komutu kullanamazsın.",
                    ephemeral: true
                });
            }

            const user = interaction.options.getUser("kullanici");
            const member = await interaction.guild.members.fetch(user.id);

            const reason = interaction.options.getString("sebep");
            const strike = Number(interaction.options.getString("strike"));

            // Strike ekle
            const totalStrike = addStrike(user.id, strike);

            // Strike rolünü güncelle
            await updateStrikeRole(member, totalStrike);

            // Ceza ID
            const cezaId = nextPenaltyId();

            // Kaydet
            addPenalty(user.id, {
                id: cezaId,
                strike,
                reason,
                staff: interaction.user.id,
                date: new Date().toISOString()
            });

            // =========================
            // LOG GÖNDER
            // =========================

            const logChannel = await interaction.guild.channels.fetch(
                config.channels.strikeLog
            );

            if (logChannel) {

                const { embed, buttons } = strikeEmbed(
                    user,
                    interaction.user,
                    reason,
                    strike,
                    totalStrike,
                    formatPenaltyId(cezaId)
                );

                await logChannel.send({
                    embeds: [embed],
                    components: [buttons]
                });

            }

            // =========================

            return interaction.reply({

                content:
`✅ ${user} kullanıcısına **${strike} Strike** verildi.

🆔 Ceza: ${formatPenaltyId(cezaId)}

📊 Toplam Strike: **${totalStrike}/5**`,

                ephemeral: true

            });

        } catch (err) {

            console.error(err);

            return interaction.reply({

                content: "❌ Bir hata oluştu.",

                ephemeral: true

            });

        }

    }

};