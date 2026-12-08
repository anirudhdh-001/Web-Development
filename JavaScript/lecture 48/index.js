// let storage = localStorage.setItem("num", 1)

// let result = localStorage.getItem("num")
// console.log(result);

// let result2 = localStorage.key("0")
// console.log(result2);

// // let result3 = localStorage.removeItem("num")
// // console.log(result);

// // localStorage.clear()

// document.querySelector("#clear-local-storage").addEventListener("click", () => {
//     localStorage.clear()
// })

// sessionStorage.setItem("session", "Item")

// fetch("").
//     then(data => data.json()).
//     then(data => console.log(data))

async function getUser(username = "nishantsaini2331") {
    const response = await fetch(`https://api.github.com/users/${username}`)
    const data = await response.json()
    return data;
}


document.querySelector("#github-form").addEventListener("submit", async (e) => {
    e.preventDefault()

    let username = document.querySelector("#github-username").value

    const data = await getUser(username)

    document.querySelector("#show-profile").innerHTML = `
        <img src=${data.avatar_url} width="100px" height="100px" alt="">
        <h2>${data.name}</h2>
        <i>username : ${data.login}</i>
        <p>bio : ${data.bio}</p>
        <p>followers : ${data.followers}</p>
        <p>following :  ${data.following}</p>
        <p>Public repos : ${data.public_repos}</p>
        `
})

function updateStatus() {
    document.querySelector("#live-status").textContent = navigator.onLine ? "Online" : "offline"
}

window.addEventListener("online", updateStatus)
window.addEventListener("offline", updateStatus)