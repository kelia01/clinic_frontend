import React from 'react'
import { Link } from 'react-router';

function LibraryHeader() {
    
  return (

    <div>

        <nav >
            <Link to="/main" style={{paddingRight:"10px"}}>Dashboard</Link>
            <Link to="/" style={{paddingRight:"10px"}}>Login</Link>
            <Link to="/office" style={{paddingRight:"10px"}}>Office</Link>
        </nav>
    </div>
  )
}

export default LibraryHeader