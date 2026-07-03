module.exports = (strike) => {

    const max = 5;

    const dolu = "█";

    const bos = "░";

    let bar = "";

    for (let i = 0; i < max; i++) {

        if (i < strike)
            bar += dolu;

        else
            bar += bos;

    }

    return `${bar} ${strike}/${max}`;

}  