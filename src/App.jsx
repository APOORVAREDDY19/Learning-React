import React from 'react'
import { Link, Outlet } from 'react-router'

const App = () => {
  return (
    <>
    <header>
      <nav>
        <Link to="/Home">Home</Link>
        <br></br>
        <Link to="/profile">Profile</Link>
      </nav>
    </header> 

    <main>
      <section>
        <Outlet />
      </section>
    </main>
    </>
  )
}

export default App