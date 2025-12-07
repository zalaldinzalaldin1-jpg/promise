function promiseWithTimeout(promise, timeout) {
  return new Promise((res, rej) => {
    const timer = setTimeout(() => {
      rej(new Error("promise vahtida tugamadi"));
    }, timeout);
    promise
      .then((result) => {
        clearTimeout(timer); 
        res(result);
      })
      .catch((err) => {
        clearTimeout(timer);
        rej(err); 
      });
  });
}
