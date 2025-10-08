import React from 'react'
import PropTypes from 'prop-types';
import { showFormattedDate } from '../../utils';

import '../../styles/detailNoteStyle.css'

export default function DetailNote({ title, createdAt, body }) {

    return (
        <>
            <div>
                <h2 className='detailnote-title'>{title}</h2>
                <h5 className='detailnote-date'>{showFormattedDate(createdAt)}</h5>
                <p className='detailnote-body'>{body}</p>
            </div>
        </>
    )
}

DetailNote.propTypes = {
    title: PropTypes.string,
    date: PropTypes.string,
    body: PropTypes.string,
};