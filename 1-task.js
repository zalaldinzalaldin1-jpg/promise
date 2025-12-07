const salomDunyo = new Promise((res, rej) => {
    setTimeout(() => {
        res("salom dunyo");
    }, 2000);
})
salomDunyo.then((message) => {
    console.log(message);
})