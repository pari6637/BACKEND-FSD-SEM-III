
import { useState } from 'react';
import './App.css';

function App() {

    const [search, setSearch] = useState('');

    const documents = [
        'FSD-Node.pdf',
        'React-Notes.pdf',
        'JavaScript-Notes.pdf'
    ];

    const filteredDocuments = documents.filter(file =>
        file.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">

            <h1>FSD Notes Portal</h1>

            <p>Search and download your study materials</p>

            <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="notes">

                {filteredDocuments.length > 0 ? (

                    filteredDocuments.map(file => (

                        <div className="note" key={file}>

                            <h3>{file}</h3>

                            <a
                                href={`http://localhost:5000/files/${encodeURIComponent(file)}`}
                            >
                                <button>Download</button>
                            </a>

                        </div>

                    ))

                ) : (

                    <p>No notes found!</p>

                )}

            </div>

        </div>
    );
}

export default App;
