const STRIKE_ROLES = {
    1: "1477726105409421343",
    2: "1477726204571418837",
    3: "1477726266273693716",
    4: "1477726323785994394",
    5: "1477726381348491406"
};

/**
 * Kullanıcının strike rollerini günceller.
 * @param {GuildMember} member
 * @param {number} strike
 */
async function updateStrikeRole(member, strike) {

    // Önce bütün strike rollerini kaldır
    for (const roleId of Object.values(STRIKE_ROLES)) {

        if (member.roles.cache.has(roleId)) {
            await member.roles.remove(roleId);
        }

    }

    // 0 strike ise rol verme
    if (strike <= 0) return;

    // 5'ten büyük olamaz
    if (strike > 5) strike = 5;

    const roleId = STRIKE_ROLES[strike];

    if (roleId) {
        await member.roles.add(roleId);
    }

}

module.exports = {
    updateStrikeRole,
    STRIKE_ROLES
};