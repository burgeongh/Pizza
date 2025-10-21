import "./Footer.css"

function Footer () {
  return (
    <>
      <footer>
        <div className="footerLogo">
          <div className="column">
            <h1 className="WhiteH1">Pizza</h1>
            <img src="/logo.png" className="icon"/>  
          </div>

          <div>
            <p className="WhiteP">© 2000-2025 Pizza</p>
          </div>
          
        </div>
      </footer>
    </>
  )
}

export default Footer;