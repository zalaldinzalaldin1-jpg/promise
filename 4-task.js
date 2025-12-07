async function nGame() {
    return 50;
}
async function nGame2() {
    return 40;
}
async function nGame3() {
    return 10;
}
Promise.all([nGame(), nGame2(), nGame3()])
    .then(values => {
        const sum = values.reduce((a, b) => a + b, 0);
        console.log("natija:", sum);  
    })
    .catch(error => {
        console.log("error:", error.message);
    });