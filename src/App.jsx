import './App.css'

function App() {


  return (
    <>
    <section style={{ textAlign: "center" }}>
      <header style={{display : "flex", justifyContent: "center", justifyContent: "space-evenly", alignItems: "center"}}>
        <img height={30} width={100} src = "https://zerodha.com/static/images/logo.svg" alt = "logo"></img>
        <nav style={{display : "flex", gap:"20px"}}>
          <a href="https://zerodha.com/open-account/">SignUp</a>
          <a href="https://zerodha.com/about/">About</a>
          <a href="https://zerodha.com/products/">Pricing</a>
          <a href="https://zerodha.com/pricing/">Products</a>
          <a href="https://support.zerodha.com/">Support</a>
        </nav>
      </header>
      <img src="https://zerodha.com/static/images/landing.svg" alt="" />
      <h2>Invest in everything</h2>
      <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
      <button id = 'btn'>SignUp</button>
    </section>
    
    </>    
  )
}

export default App
