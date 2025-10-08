import React from 'react'
import { useSearchParams } from 'react-router-dom';
import { useLang } from '../../Context/LocaleContext';

export default function SearchNote() {
    const [searchParams, setSearchParams] = useSearchParams();
    const keyword = searchParams.get('keyword');
    const {lang} = useLang();

    const onKeywordChangedHandler = (event) => {
        const newKeyword = event.target.value;

        setSearchParams({keyword: newKeyword});
    }

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder={lang === 'id' ? 'Cari catatan' : 'Search note'}
                value={keyword}
                onChange={onKeywordChangedHandler}
            />
        </div>
    );
}