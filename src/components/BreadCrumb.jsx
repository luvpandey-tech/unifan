import React from 'react'

function BreadCrumb() {
  return (
    <div className="breadcrumb">
        <div className="container">
            <nav>
                <ul>
                    <li className="breadcrumb-item"><a href="/">Home</a></li>
                    <li className="breadcrumb-item active">hello</li>
                </ul>
            </nav>
        </div>
    </div>
  )
}

export default BreadCrumb