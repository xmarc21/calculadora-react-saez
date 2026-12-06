function Layout({ children }) {
  return (
    <div className="container">
      <div className="calculadora">
        {children}
      </div>
    </div>
  )
}

export default Layout
