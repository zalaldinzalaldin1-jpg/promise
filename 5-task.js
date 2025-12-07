const promise1 = new Promise((res, _rej) => {
    setTimeout(() => {
        res('Promise 1 ');
    }, 3000); 
});
const promise2 = new Promise((res, _rej) => {
    setTimeout(() => {
        res('Promise 2');
    }, 1000); 
});
const promise3 = new Promise((res, _rej) => {
    setTimeout(() => {
        res('Promise 3');
    }, 2000);
});
Promise.race([promise1, promise2, promise3])
    .then(result => {
        console.log('Consolga eng tez chikkane natija', result);
    })
    .catch(error => {
        console.log('Error:', error);
    });