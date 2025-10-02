const divEle = document.querySelector(".card-container");

// function getDetails(id) {
//   const req = fetch(`https://dummyjson.com/users/${id}`);

//   const response = req.then((response) => {
//     return response.json();
//   });
//   response.then((user) => console.log(user));
// }
// getDetails(2);
function getUser(url) {
  return fetch(url).then((response) => {
    console.log(response);
    if (!response.ok) {
      throw new Error("It doesnt match ID");
    }
    // console.log(response.json());
    return response.json();
  });
}

function getDetails(id) {
  getUser(`https://dummyjson.com/users/${id}`)
    .then((user) => {
      console.log(user)
      displayUser(user, "beforeend");
      return getUser(`https://dummyjson.com/users/${id - 1}`);
    })
    .then((user) => {
      displayUser(user, "afterbegin", "other");
      return getUser(`https://dummyjson.com/users/${id - 2}`);
    })
    .then((user) => {
      displayUser(user, "afterbegin", "other");
    })

    .catch((err) => {
      console.error(err);
    });
}

function displayUser(data, pos, className = "") {
  const card = `<div class="user-card ${className}">
        <img src=${data.image} alt="Profile Image" />
        <h3>${data.firstName}</h3>
        <h3>${data.lastName}</h3>
        <p class="email">${data.email}</p>
        <button class="btn">View Profile</button>
        </div>`;
  divEle.insertAdjacentHTML(pos, card);
}

getDetails(4);
