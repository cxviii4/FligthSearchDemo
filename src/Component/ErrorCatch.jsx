

import React from 'react'

function ErrorCatch({error,reset}) {
  return (
    <div>
        <center><strong>Caught some unknown error</strong></center>
        <p>{error.message}</p>
        <button onClick={reset}>reset</button>
    </div>
  )
}

export default ErrorCatch
