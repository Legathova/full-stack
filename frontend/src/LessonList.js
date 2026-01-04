import React from 'react';

class LessonList extends React.Component {
    getStudentName(studentId) {
        const student = this.props.students.find(s => s.id === studentId);
        return student ? student.name : '-';
    }

    formatDate(dateTimeString) {
        if (!dateTimeString) return '-';
        const date = new Date(dateTimeString);
        return date.toLocaleString('sk-SK');
    }

    render() {
        const { lessons, onEdit, onDelete, onAdd, onSignIn, onSignOut, students } = this.props;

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
                    Pridať lekciu
                </button>

                <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                            <th style={{ padding: '10px', textAlign: 'left' }}>ID</th>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Dátum a čas</th>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Študent</th>
                            <th style={{ padding: '10px', textAlign: 'left' }}>Akcie</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lessons.map(l => (
                            <tr key={l.id} style={{ borderBottom: '1px solid #ddd' }}>
                                <td style={{ padding: '10px' }}>{l.id}</td>
                                <td style={{ padding: '10px' }}>{this.formatDate(l.dateTimeStart)}</td>
                                <td style={{ padding: '10px' }}>{this.getStudentName(l.studentId)}</td>
                                <td style={{ padding: '10px' }}>
                                    <button
                                        onClick={() => onEdit(l)}
                                        style={{ marginRight: '5px', padding: '5px 10px', cursor: 'pointer' }}
                                    >
                                        Upraviť
                                    </button>
                                    <button
                                        onClick={() => onDelete(l.id)}
                                        style={{ marginRight: '5px', padding: '5px 10px', cursor: 'pointer', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '3px' }}
                                    >
                                        Zmazať
                                    </button>
                                    {!l.studentId && students.length > 0 && (
                                        <select
                                            onChange={(e) => {
                                                if (e.target.value) {
                                                    onSignIn(e.target.value, l.id);
                                                }
                                            }}
                                            style={{ padding: '5px 10px', marginRight: '5px' }}
                                        >
                                            <option value="">Prihlásiť...</option>
                                            {students.map(s => (
                                                <option key={s.id} value={s.id}>{s.name}</option>
                                            ))}
                                        </select>
                                    )}
                                    {l.studentId && (
                                        <button
                                            onClick={() => onSignOut(l.id)}
                                            style={{ padding: '5px 10px', cursor: 'pointer', backgroundColor: '#ff9800', color: 'white', border: 'none', borderRadius: '3px' }}
                                        >
                                            Odhlásiť
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {lessons.length === 0 && (
                    <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                        Žiadne lekcie
                    </p>
                )}
            </div>
        );
    }
}

export default LessonList;
