import React from 'react'
import logo from '../images/icons/logo.png'
import search from '../images/icons/search-icon.png'
import cart from '../images/icons/cart.svg'
import { Link } from 'react-router-dom'
function Header() {
  return (
    <div>
        <header className="header-wrapper">
			<div className="internal-wrapper"> 
				<div className="header-links-wrapper">
					<ul>
						<li className="logo-link"><Link to="/"><img src={logo}/></Link></li>
						<li><Link to="/Macbook">Mac</Link></li>
						<li><Link to="/iphone">iphone</Link></li>
						<li><Link to="/ipad">ipad</Link></li>
						<li><Link to="/watch">watch</Link></li>
						<li><Link to="/youtube">YouTube</Link></li>
						<li><Link to="#">Music</Link></li>
						<li><Link to="#">Support</Link></li>
						<li className="search-link"><Link to="/search/"><img src={search}/></Link></li>
						<li className="cart-link"><Link  to="/cart/"><img src={cart}/></Link></li>
					</ul>					
				</div>
			</div>
		</header>
      
    </div>
  )
}

export default Header
