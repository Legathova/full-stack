import React from 'react';

class StudentForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            name: props.student ? props.student.name : '',
            contact: props.student ? props.student.contact : '',
            level: props.student ? props.student.level : ''
        };
    }

    handleSubmit = (e) => {
        e.preventDefault();

        if (!this.state.name.trim() || !this.state.contact.trim()) {
            alert('Meno a kontakt sú povinné');
            return;
        }

        const studentData = {
            name: this.state.name,
            contact: this.state.contact,
            level: this.state.level
        };

        if (this.props.student) {
            studentData.id = this.props.student.id;
        }

        this.props.onSave(studentData);
    }

    render() {
        return (
            <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
                <h3>{this.props.student ? 'Upraviť študenta' : 'Pridať študenta'}</h3>

                <form onSubmit={this.handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>
                            Meno:
                            <input
                                type="text"
                                value={this.state.name}
                                onChange={(e) => this.setState({ name: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    boxSizing: 'border-box',
                                    border: '1px solid #ccc',
                                    borderRadius: '3px'
                                }}
                            />
                        </label>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>
                            Kontakt:
                            <input
                                type="text"
                                value={this.state.contact}
                                onChange={(e) => this.setState({ contact: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    boxSizing: 'border-box',
                                    border: '1px solid #ccc',
                                    borderRadius: '3px'
                                }}
                            />
                        </label>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>
                            Level:
                            <input
                                type="text"
                                value={this.state.level}
                                onChange={(e) => this.setState({ level: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    boxSizing: 'border-box',
                                    border: '1px solid #ccc',
                                    borderRadius: '3px'
                                }}
                            />
                        </label>
                    </div>

                    <div>
                        <button
                            type="submit"
                            style={{
                                padding: '10px 20px',
                                backgroundColor: '#4CAF50',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                marginRight: '10px'
                            }}
                        >
                            Uložiť
                        </button>
                        <button
                            type="button"
                            onClick={this.props.onCancel}
                            style={{
                                padding: '10px 20px',
                                backgroundColor: '#f44336',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Zrušiť
                        </button>
                    </div>
                </form>
            </div>
        );
    }
}

export default StudentForm;
