import React from 'react';
import { showFormattedDate } from '../../utils';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

// import style
import '../../styles/cardNoteStyle.css';
import { useTheme } from '../../Context/ThemeContext';
import { useLang } from '../../Context/LocaleContext';

export default function CardNote({ title, body, createdAt, archived, onDelete, onActiveArchive, onUndoArchive, id }) {
    const { theme } = useTheme();
    const { lang } = useLang();
    
    return (
        <div className="cardnote container">
            <div className="card-note-wrap">
                <h3 className='cardnote-title'>
                    <Link to={`/note/${id}`} style={{ textDecoration: 'none', color: theme === 'light' ? '#bb2649' : '#ffffff' }}>
                        {title}
                    </Link>
                </h3>
                <p className='cardnote-date'>{showFormattedDate(createdAt)}</p>
                <p className='cardnote-body'>{body}</p>
            </div>
            <div className="cardnote-button">
                {archived ? (
                    <button onClick={() => onUndoArchive(id)} className='button-archive'>{lang === 'id' ? 'Kembalikan' : 'Restore'}</button>
                ) : (
                    <button onClick={() => onActiveArchive(id)} className='button-archive'>{lang === 'id' ? 'Arsipkan' : 'Archived'}</button>
                )}
                <button className='button-delete' onClick={() => onDelete(id)}>{ lang === 'id' ? 'Hapus' : 'Delete'}</button>
            </div>
        </div>
    )
}

CardNote.propTypes = {
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    archived: PropTypes.bool.isRequired,
    onDelete: PropTypes.func.isRequired,
    onActiveArchive: PropTypes.func.isRequired,
    onUndoArchive: PropTypes.func.isRequired,
    id: PropTypes.string.isRequired,
};