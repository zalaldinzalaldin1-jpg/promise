const promise1 = new Promise((res, _rej) => {
    setTimeout(() => {
        res(5);
    }, 1000);
});
const promise2 = (num) => {
    return new Promise((res, _rej) => {
        res(num * 2);
    });
};
const promise3 = (num) => {
    return new Promise((res, _rej) => {
        console.log("natija:", num);
        res(num);
    });
};
promise1
    .then(result => promise2(result))
    .then(result => promise3(result))
    .catch(err => console.error(err));