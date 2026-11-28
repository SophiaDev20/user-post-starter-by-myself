// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"
 const userListEl = document.querySelector('.user-list')

async function main() {
  const users = await fetch("https://jsonplaceholder.typicode.com/users")
  const usersData = await users.json() //.json brings it into JS/frontend land.

  userListEl.innerHTML = usersData.map((user) => userHTML(user)).join('')//.join converts the array into a string. 

  }

  main() //and call main

  function showUserPosts(id) {
    localStorage.setItem("id", id)
    window.location.href = `${window.location.origin}/user.html` //this is how you route to a new page in vanilla js
  }

function userHTML(user) {
  return `<div class="user-card" onclick="showUserPosts(${user.id})">
<div class="user-card__container">
<h3>${user.name}</h4>
  <p><b>Email:</b> ${user.email}</p>
  <p><b>Phone:</b> ${user.phone}</p>
  <p><b>Website:</b> <a href="https://${user.website}" target="_blank">${user.website}</a></p>
</div>
</div>`
}
