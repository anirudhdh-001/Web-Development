import React from 'react'
import { useNavigate } from 'react-router'

function Login() {

    const navigate = useNavigate();

    function handelLogin(e) {
        e.preventDefault()
        console.log("login");
        navigate("/dashboard")
    }

    return (
        <div>
            <h1>Login</h1>
            <form action="" onSubmit={handelLogin}>
                <input type="text" name="username" id="" />
                <button>Login</button>
            </form>
        </div>
    )
}

export default Login