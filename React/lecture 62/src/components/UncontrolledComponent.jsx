import { useState } from 'react'

function UncontrolledComponent() {

  const [form, setForm] = useState({ name: "", email: "", password: "" })

  function signup(e) {
    e.preventDefault();
    const formData = new FormData(e.target)
    console.log(Object.fromEntries(formData));
  }

  return (
    <>
      <h1>Uncontrolled Components</h1>

      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name</label>
        <input  type="text" name="name" id="name" />
        <br />
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" />
        <br />
        <label htmlFor="password">Password</label>
        <input type="text" name="password" id="password" />
        <br />
        <button>Submit</button>
      </form>
    </>
  )
}

export default UncontrolledComponent