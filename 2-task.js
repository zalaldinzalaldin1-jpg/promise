const myPromise = new Promise((res, rej) => {
    setTimeout(() => {
        rej("Hato yuz berdi")
    }, 1000);
});
myPromise
    .then(result => {
        console.log("natija", result);
    })
    .catch(error => {
        console.log("Error", error);
    });