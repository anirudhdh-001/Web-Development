import React from 'react'

function Key() {
    const students = ["allok", "rahul", "sanjay", "mehul", "nishchay"]
    return (
        <ul>{students.map(student => <li key={student}>{student}</li>)}</ul>
    )
}

export default Key
