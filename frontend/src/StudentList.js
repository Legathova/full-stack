import React from 'react';

class StudentList extends React.Component {
    render() {
        const { students, onSelect, onEdit, onDelete, onAdd } = this.props;

        return (
            <div>
                <button
                    onClick={onAdd}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginBottom: '15px'
                    }}
                >
                    Pridať študenta
                </button>

                <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                            <th style={{ padding: '10px', textAlign: 'left' }}>ID</th>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Meno</th>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Kontakt</th>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Level</th>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Akcie</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(s => (
                            <tr key={s.id} style={{ borderBottom: '1px solid #ddd' }}>
                                <td style={{ padding: '10px' }}>{s.id}</td>
                                <td style={{ padding: '10px' }}>{s.name}</td>
                                <td style={{ padding: '10px' }}>{s.contact}</td>
                                <td style={{ padding: '10px' }}>{s.level || '-'}</td>
                                <td style={{ padding: '10px' }}>
                                    <button
                                        onClick={() => onEdit(s)}
                                        style={{ marginRight: '5px', padding: '5px 10px', cursor: 'pointer' }}
                                    >
                                        Upraviť
                                    </button>
                                    <button
                                        onClick={() => onDelete(s.id)}
                                        style={{ marginRight: '5px', padding: '5px 10px', cursor: 'pointer', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '3px' }}
                                    >
                                        Zmazať
                                    </button>
                                    <button
                                        onClick={() => onSelect(s)}
                                        style={{ padding: '5px 10px', cursor: 'pointer', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '3px' }}
                                    >
                                        Lekcie
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {students.length === 0 && (
                    <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                        Žiadni študenti
                    </p>
                )}
            </div>
        );
    }
}

export default StudentList;
