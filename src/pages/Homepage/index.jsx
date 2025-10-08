import React, { useEffect, useState } from 'react'

// import component
import NoteList from '../../components/NoteList'
import ButtonAdd from '../../components/ButtonAdd';
import { FaPlus } from 'react-icons/fa';
import { useSearchParams } from 'react-router-dom';
import { getNotes, deleteNote, getArchivedNotes, archiveNote, unarchiveNote } from '../../utils/api-data';
import { useLang } from '../../Context/LocaleContext';

export default function Homepage() {
    const [searchParams] = useSearchParams();
    const keyword = searchParams.get('keyword') || '';
    const [notes, setNotes] = useState([]);
    const [archivedNotes, setArchivedNotes] = useState([]);
    const {lang} = useLang();

    // hapus data
    const onDeleteNoteHandler = async(id) => {
        await deleteNote(id);
        const { data: dataNote } = await getNotes();
        const { data: dataArchived } = await getArchivedNotes();


        alert('Catatan berhasil dihapus');
        setNotes(dataNote);
        setArchivedNotes(dataArchived);
    }

    // arsipkan data
    const onActiveArchiveHandler = async(id) => {
        await archiveNote(id);
        const { data: dataNote } = await getNotes();
        const { data: dataArchived } = await getArchivedNotes();

        alert('Catatan berhasil diarsipkan');
        setNotes(dataNote);
        setArchivedNotes(dataArchived);
    }

    // kembali ke status non archive
    const onUndoArchiveHandler = async(id) => {
        await unarchiveNote(id);
        const { data: dataNote } = await getArchivedNotes();
        const { data: dataUndo } = await getNotes();

        alert('Catatan berhasil dikembalikan');
        setArchivedNotes(dataNote);
        setNotes(dataUndo);
    }

    useEffect(() => {
        getNotes().then(({ data }) => {
            setNotes(data);
        })

        getArchivedNotes().then(({ data }) => {
            setArchivedNotes(data);
        })
    }, [])

    const activeNote = notes.filter(note => !note.archived && note.title.toLowerCase().includes(keyword.toLowerCase()));
    const archivedNote = archivedNotes.filter(note => note.archived && note.title.toLowerCase().includes(keyword.toLowerCase()));
    
    return (
        <div className="wrap container">
            <NoteList
                heading={lang === 'id' ? 'Catatan Aktif' : 'Active Notes'}
                notes={activeNote}
                onActiveArchive={onActiveArchiveHandler}
                onUndoArchive={onUndoArchiveHandler}
                onDelete={onDeleteNoteHandler}
            />
            <NoteList
                heading={lang === 'id' ? 'Catatan Arsip' : 'Archived Notes'}
                notes={archivedNote}
                onActiveArchive={onActiveArchiveHandler}
                onUndoArchive={onUndoArchiveHandler}
                onDelete={onDeleteNoteHandler} />
            <ButtonAdd href={'/add'} icon={<FaPlus />} />
        </div>
    );
}