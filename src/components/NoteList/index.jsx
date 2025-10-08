import React from 'react';

// import style
import '../../styles/noteListStyle.css';
import CardNote from '../CardNote';
import { useLang } from '../../Context/LocaleContext';

export default function NoteList({ notes, heading, onDelete, onActiveArchive, onUndoArchive }) {
    const { lang } = useLang();
    return (
        <div>
            <h2 className='notelist-title'>{heading}</h2>
            <div className="notelist container">
                {notes.length ? (
                    notes.map((note) => (
                        <CardNote
                            key={note.id}
                            title={note.title}
                            body={note.body}
                            createdAt={note.createdAt}
                            archived={note.archived}
                            onDelete={onDelete}
                            onActiveArchive={onActiveArchive}
                            onUndoArchive={onUndoArchive}
                            id={note.id} />
                    ))
                ) : (
                    <h4 className='notelist-empty'>{lang === 'id' ? 'Tidak ada catatan' : 'No notes'}</h4>
                )}
            </div>
        </div>
    )
}
