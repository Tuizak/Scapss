import React from 'react'
import { Link, Outlet} from 'react-router-dom'

export const Navbar = () => {
  return (
    <div>
        <nav>
            <ul>
                <li> 
                    <Link to="/">LOGO</Link>
                </li>
                <li>
                    <Link to="/Info">Nosotros</Link>
                </li>
                <li>
                    <Link to="/ViewItem">Modelos</Link>
                </li>
            </ul>
        </nav>
        <Outlet/>
    </div>
  )
}
