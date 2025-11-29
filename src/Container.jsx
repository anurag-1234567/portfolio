    import React from 'react'

function Container({ backgroundimage, children }) {
  return (
    <div
      style={{
        backgroundImage: `url(${backgroundimage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        width: '100%'
      }}
    >
      {children}
    </div>
  )
}

export default Container
