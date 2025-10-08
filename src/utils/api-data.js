const BASE_URL = "https://notes-api.dicoding.dev/v1";

// simpan localStorage
function putStorage(token) {
    localStorage.setItem('token', token);
}

// ambil localStorage
function getStorage() {
    return localStorage.getItem('token');
}

async function fetchWithToken(url, options = {}) {
    return fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getStorage()}`
        }
    });
}

// regsiter
async function register({ name, email, password }) {
    console.log(name, email, password);
    const response = await fetch(`${BASE_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({name, email, password})
    })

    console.log(response);

    const convertJson = await response.json();
    if (convertJson.status !== 'success') {
        alert(convertJson.message);
        return {error: true, data: null};
    }

    return {error: false, data: convertJson.data};
}

// login
async function login({email, password}) {
    const response = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({email, password})
    })

    const convertJson = await response.json();
    if (convertJson.status !== 'success') {
        alert(convertJson.message);
        return {error: true, data: null};
    }

    return {error: false, data: convertJson.data.accessToken};
}

// cek sudah login
async function getUserLogged() {
    const response = await fetchWithToken(`${BASE_URL}/users/me`);
    const convertJson = await response.json();

    if (convertJson.status !== 'success') {
        return { error: true, data: null };
    }

    return { error: false, data: convertJson.data };
}

// tampilkan data note
async function getNotes() {
    const response = await fetchWithToken(`${BASE_URL}/notes`);
    const convertJson = await response.json();

    if (convertJson.status !== 'success') {
        return { error: true, data: [] };
    }

    return { error: false, data: convertJson.data };
}

// tampilan data note berdasarkan archived
async function getArchivedNotes() { 
    const response = await fetchWithToken(`${BASE_URL}/notes/archived`);
    const convertJson = await response.json();

    if (convertJson.status !== 'success') {
        return { error: true, data: [] };
    }

    return { error: false, data: convertJson.data };
}

// detail data note
async function getNote(id) {
    const response = await fetchWithToken(`${BASE_URL}/notes/${id}`);
    const convertJson = await response.json();

    if (convertJson.status !== 'success') {
        return { error: true, data: null };
    }

    return { error: false, data: convertJson.data };
}

// tambah data note
async function addNote({ title, body }) {
    const response = await fetchWithToken(`${BASE_URL}/notes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, body }),
    });

    const convertJson = await response.json();
    if (convertJson.status !== "success") {
        alert(convertJson.message);
        return { error: true };
    }

    return { error: false };
}

// hapus data note
async function deleteNote(id) {
    const response = await fetchWithToken(`${BASE_URL}/notes/${id}`, {
        method: "DELETE",
    });

    const convertJson = await response.json();
    if (convertJson.status !== "success") {
        alert(convertJson.message);
        return { error: true };
    }

    return { error: false };
}

// melakukan archived note
async function archiveNote(id) {
    const response = await fetchWithToken(`${BASE_URL}/notes/${id}/archive`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        }
    });

    const convertJson = await response.json();
    if (convertJson.status !== "success") {
        alert(convertJson.message);
        return { error: true };
    }

    return { error: false };
}

// melakukan undo archived note
async function unarchiveNote(id) {
    const response = await fetchWithToken(`${BASE_URL}/notes/${id}/unarchive`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        }
    });

    const convertJson = await response.json();
    if (convertJson.status !== "success") {
        alert(convertJson.message);
        return { error: true };
    }

    return { error: false };
}

export {
    putStorage,
    getStorage,
    fetchWithToken,
    register,
    login,
    getUserLogged,
    getNotes,
    addNote,
    deleteNote,
    getNote,
    archiveNote,
    getArchivedNotes,
    unarchiveNote
};