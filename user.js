// user.js code goes in here
const postListEl = document.querySelector('.post-list')
const id = localStorage.getItem('id')


async function onSearchChange(event) {
  const id = event.target.value
 renderPosts(id)
}

async function renderPosts(id) {
const posts = await fetch (`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
const postsData = await posts.json()  
postListEl.innerHTML = postsData.map(post => postHTML(post)).join('')
}

function postHTML(post) {
  return `<div class="post">
      <div class="post__title">
        ${post.title}
      </div>
      <p class="post__body">
        ${post.body}
      </p>
    </div>`
}

renderPosts(id)

async function main() {
const id = localStorage.getItem("id")
const posts = await fetch (`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
const postsData = await posts.json()
console.log(postsData)



postListEl.innerHTML = postsData.map(post =>
  `<div class="post">
      <div class="post__title">
        ${post.title}
      </div>
      <p class="post__body">
        ${post.body}
      </p>
    </div>`
).join('')

} //make sure this bracket holds everything except main()

main() 
