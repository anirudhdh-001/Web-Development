const form = document.querySelector("#form")
const btn = document.querySelector("#btn")
const username = document.querySelector("#username")
const bio = document.querySelector("#bio")
const charCount = document.querySelector("#char-count")
const cheakbox = document.querySelector("#cheakbox")
const country = document.querySelector("#country")
const passwordHint = document.querySelector("#password-hint")
const password = document.querySelector("#password")
const email = document.querySelector("#email")
const errorMsg = document.querySelector("#error-msg")

const LIMIT = 150
charCount.textContent = `${LIMIT} characters remaning`

function validuserName(username) {
    if (username.value.trim().length === 0) {

        // alert("please enter your name")
        errorMsg.textContent = "please enter your name"
        return false
    }
    return true
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const isValidUserName = validuserName(username)

    if (isValidUserName) {
        console.log("Form is valid");
    } else {
        console.log("Form invalid");
    }

    // const email = document.querySelector("#email").value

    // console.log({ username: username.value, email: email.value, password: password.value });
})

// bio.addEventListener("input", (e) => {
//     const remaining = LIMIT - bio.value.length
//     charCount.textContent = `${remaining} characters remaning`
// })

// cheakbox.addEventListener("input", (e) => {
//     console.log(cheakbox.checked);
// })

// cheakbox.addEventListener("change", (e) => {
//     console.log(cheakbox.checked);
// })

// country.addEventListener("input", (e) => {
//     console.log(country.value);
// })

// username.addEventListener("focus", (e) => {
//     console.log("focus", username.value);
// })

// username.addEventListener("blur", (e) => {
//     console.log("blur", username.value);
// })

// password.addEventListener("focus", (e) => {
//     passwordHint.classList.remove("hidden")
// })

// password.addEventListener("blur", (e) => {
//     passwordHint.classList.add("hidden")
// })