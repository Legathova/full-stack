import React from 'react';

class LessonForm extends React.Component {
    constructor(props) {
        super(props);

        let dateTimeValue = '';
        if (props.lesson && props.lesson.dateTimeStart) {
            const date = new Date(props.lesson.dateTimeStart);
            dateTimeValue = date.toISOString().slice(0, 16);
        }

        this.state = {
            dateTimeStart: dateTimeValue
        };
    }

    handleSubmit = (e) => {
        e.preventDefault();

        if (!this.state.dateTimeStart) {
            alert('Dátum a čas sú povinné');
            return;
        }

        const lessonData = {
            dateTimeStart: new Date(this.state.dateTimeStart).toISOString()
        };

        if (this.props.lesson) {
            lessonData.id = this.props.lesson.id;
        }

        this.props.onSave(lessonData);
    }

    render() {
        return (
            <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
                <h3>{this.props.lesson ? 'Upraviť lekciu' : 'Pridať lekciu'}</h3>

                <form onSubmit={this.handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>
                            Dátum a čas:
                            <input
                                type="datetime-local"
                                value={this.state.dateTimeStart}
                                onChange={(e) => this.setState({ dateTimeStart: e.target.value })}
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

export default LessonForm;
