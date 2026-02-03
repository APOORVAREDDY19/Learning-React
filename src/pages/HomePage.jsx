import React from 'react'

const HomePage = () => {
  React.useEffect(() => {
    console.log("componentDidMount")

    return () => {console.log("componentWillUnmount")}
  }, [])
  return (
    <h1>HomePage-outlet</h1>
  )
}

export default HomePage