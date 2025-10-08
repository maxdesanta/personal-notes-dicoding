import React from 'react'
import { Link } from 'react-router-dom'

import '../../styles/buttonAddStyle.css'

export default function ButtonAdd({href, icon}) {
    return (
        <div className="button-add">
            <Link to={href}>
                <button className="action container" type="button">
                    {icon}
                </button>
            </Link>
        </div>
    )
}
