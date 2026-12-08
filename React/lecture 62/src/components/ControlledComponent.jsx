import { useState } from 'react'

function ControlledComponent() {

  const [form, setForm] = useState({ name: "", email: "", password: "" })

  function signup(e) {
    e.preventDefault();
    console.log("form submited");
    console.log(form);
  }

  function handelInput(e) {
    const { value, name } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }))
  }



  return (
    <>
      <h1>controlled Component</h1>

      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name</label>
        <input value={form.name} type="text" name="name" id="name" onInput={handelInput} />
        <br />
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" onInput={handelInput} />
        <br />
        <label htmlFor="password">Password</label>
        <input type="text" name="password" id="password" onInput={handelInput} />
        <br />
        <button>Submit</button>
      </form>
    </>
  )
}

export default ControlledComponent