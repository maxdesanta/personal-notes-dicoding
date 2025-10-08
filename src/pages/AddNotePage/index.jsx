import React from 'react'
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import useInput from '../../hooks/useInput';
import { addNote } from '../../utils/api-data';

import '../../styles/addFormStyle.css';
import { useLang } from '../../Context/LocaleContext';

export default function AddNotePage() {
    const navigate = useNavigate();
    const [title, handleTitleChange] = useInput('');
    const [body, handleBodyChange] = useInput('');
    const limit = 50;
    const { lang } = useLang();

    // kondisi jika input melebihi batas maka input berhenti
    const onTitleChangeEventHandler = (event) => {
        const inputVal = event.target.value;
        if (inputVal.length <= limit) {
            handleTitleChange(event);
        }
    }
    // proses tambah
    const onAddNoteHandler = async(event) => {
        event.preventDefault();

        addNote({ title, body });
        alert('Catatan berhasil ditambahkan');
        navigate('/');
    }

    return (
        <div className="wrap container">
            <div className="add-form container">
                <h2>{lang === 'id' ? 'Tambah Catatan' : 'Add Note'}</h2>
                <form onSubmit={onAddNoteHandler}>
                    <div className="form container">
                        <div className="input-title-group">
                            <input type="text" value={title} onChange={onTitleChangeEventHandler} placeholder={lang === 'id' ? 'Judul' : 'Title'} />
                            {lang === 'id' ? (
                                <p>Tersisa {limit - title.length} karakter</p>
                            ) : (
                                <p>Remaining {limit - title.length} characters</p>
                            )}
                        </div>
                        <textarea placeholder={lang === 'id' ? 'Catatan' : 'Note'} value={body} onChange={handleBodyChange} rows="10" />
                        <button type="submit">Tambah</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

AddNotePage.propTypes = {
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    archived: PropTypes.bool.isRequired,
    id: PropTypes.string.isRequired,
}