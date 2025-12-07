async function getUserDataFlow(userId) {
  try {
    const user = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(r => r.json());

    const posts = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
      .then(r => r.json());

    const comments = await fetch(`https://jsonplaceholder.typicode.com/posts/${posts[0].id}/comments`)
      .then(r => r.json());

    console.log("foydalanuvchi:", user);
    console.log("foydalanuvchining postlari:", posts);
    console.log("birinchi postining komentlari:", comments);

  } catch (error) {
    console.error("DANGGG", error);
  }
}
getUserDataFlow(1);