import React, { useEffect, useState } from 'react'
// import { getNote } from '../../utils/local-data'
import { useParams } from 'react-router-dom'

import DetailNote from '../../components/DetailNote'
import { getNote } from '../../utils/api-data';


export default function DetailNotePage() {
    const { id } = useParams();
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchNote = async () => {
        const { error, data } = await getNote(id);

        if (error) {
            console.log(error);
            return;
        }

        setNote(data);
        setLoading(false);
    }

    useEffect(() => {
        fetchNote();
    }, [id]);

    if (loading) {
        return <h1>Loading...</h1>
    }

    if (!note) {
        return <h1>Catatan tidak ditemukan</h1>
    }

    return (
        <div className='wrap container'>
            <DetailNote title={note.title} createdAt={note.createdAt} body={note.body} />
        </div>
    );
}
