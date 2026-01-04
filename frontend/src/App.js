import React from 'react';
import StudentList from './StudentList';
import LessonList from './LessonList';
import StudentForm from './StudentForm';
import LessonForm from './LessonForm';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      students: [],
      lessons: [],
      selectedStudent: null,
      showStudentForm: false,
      editingStudent: null,
      showLessonForm: false,
      editingLesson: null,
      loading: false
    };
  }

  componentDidMount() {
    this.fetchStudents();
  }

  fetchStudents = async () => {
    try {
      this.setState({ loading: true });
      const res = await fetch('/student/list');
      const data = await res.json();
      this.setState({ students: data, loading: false });
    } catch (e) {
      alert('Chyba pri načítavaní študentov');
      this.setState({ loading: false });
    }
  }

  fetchLessons = async () => {
    try {
      this.setState({ loading: true });
      const res = await fetch('/lesson/list');
      const data = await res.json();
      this.setState({ lessons: data, loading: false });
    } catch (e) {
      alert('Chyba pri načítavaní lekcií');
      this.setState({ loading: false });
    }
  }

  handleCreateStudent = async (studentData) => {
    try {
      const res = await fetch('/student/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
      if (res.ok) {
        this.setState({ showStudentForm: false, editingStudent: null });
        this.fetchStudents();
      } else {
        const error = await res.json();
        alert('Chyba: ' + (error.errorMessage || 'Nepodarilo sa vytvoriť študenta'));
      }
    } catch (e) {
      alert('Chyba pri vytváraní študenta');
    }
  }

  handleUpdateStudent = async (studentData) => {
    try {
      const res = await fetch('/student/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
      if (res.ok) {
        this.setState({ showStudentForm: false, editingStudent: null });
        this.fetchStudents();
      } else {
        alert('Chyba pri aktualizácii študenta');
      }
    } catch (e) {
      alert('Chyba pri aktualizácii študenta');
    }
  }

  handleDeleteStudent = async (studentId) => {
    if (!window.confirm('Naozaj chcete zmazať tohto študenta?')) {
      return;
    }
    try {
      const res = await fetch('/student/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: studentId })
      });
      if (res.ok) {
        this.fetchStudents();
        if (this.state.selectedStudent && this.state.selectedStudent.id === studentId) {
          this.setState({ selectedStudent: null, lessons: [] });
        }
      } else {
        alert('Chyba pri mazaní študenta');
      }
    } catch (e) {
      alert('Chyba pri mazaní študenta');
    }
  }

  handleCreateLesson = async (lessonData) => {
    try {
      const res = await fetch('/lesson/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lessonData)
      });
      if (res.ok) {
        this.setState({ showLessonForm: false, editingLesson: null });
        this.fetchLessons();
      } else {
        const error = await res.json();
        alert('Chyba: ' + (error.errorMessage || 'Nepodarilo sa vytvoriť lekciu'));
      }
    } catch (e) {
      alert('Chyba pri vytváraní lekcie');
    }
  }

  handleUpdateLesson = async (lessonData) => {
    try {
      const res = await fetch('/lesson/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lessonData)
      });
      if (res.ok) {
        this.setState({ showLessonForm: false, editingLesson: null });
        this.fetchLessons();
      } else {
        alert('Chyba pri aktualizácii lekcie');
      }
    } catch (e) {
      alert('Chyba pri aktualizácii lekcie');
    }
  }

  handleDeleteLesson = async (lessonId) => {
    if (!window.confirm('Naozaj chcete zmazať túto lekciu?')) {
      return;
    }
    try {
      const res = await fetch('/lesson/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: lessonId })
      });
      if (res.ok) {
        this.fetchLessons();
      } else {
        alert('Chyba pri mazaní lekcie');
      }
    } catch (e) {
      alert('Chyba pri mazaní lekcie');
    }
  }

  handleSignIn = async (studentId, lessonId) => {
    try {
      const res = await fetch('/lesson/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, lessonId })
      });
      if (res.ok) {
        this.fetchLessons();
      } else {
        const error = await res.json();
        alert('Chyba: ' + (error.errorMessage || 'Nepodarilo sa prihlásiť'));
      }
    } catch (e) {
      alert('Chyba pri prihlasovaní na lekciu');
    }
  }

  handleSignOut = async (lessonId) => {
    try {
      const res = await fetch('/lesson/signout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId })
      });
      if (res.ok) {
        this.fetchLessons();
      } else {
        alert('Chyba pri odhlasovaní z lekcie');
      }
    } catch (e) {
      alert('Chyba pri odhlasovaní z lekcie');
    }
  }

  selectStudent = (student) => {
    this.setState({ selectedStudent: student });
    this.fetchLessons();
  }

  render() {
    return (
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ color: '#333' }}>Správa študentov a lekcií</h1>

        {this.state.loading && <p>Načítavam...</p>}

        <div style={{ marginBottom: '40px' }}>
          <h2>Študenti</h2>

          {!this.state.showStudentForm && (
            <StudentList
              students={this.state.students}
              onSelect={this.selectStudent}
              onEdit={(student) => this.setState({ showStudentForm: true, editingStudent: student })}
              onDelete={this.handleDeleteStudent}
              onAdd={() => this.setState({ showStudentForm: true, editingStudent: null })}
            />
          )}

          {this.state.showStudentForm && (
            <StudentForm
              student={this.state.editingStudent}
              onSave={this.state.editingStudent ? this.handleUpdateStudent : this.handleCreateStudent}
              onCancel={() => this.setState({ showStudentForm: false, editingStudent: null })}
            />
          )}
        </div>

        {this.state.selectedStudent && (
          <div>
            <h2>Lekcie pre: {this.state.selectedStudent.name}</h2>

            {!this.state.showLessonForm && (
              <LessonList
                lessons={this.state.lessons}
                students={this.state.students}
                onEdit={(lesson) => this.setState({ showLessonForm: true, editingLesson: lesson })}
                onDelete={this.handleDeleteLesson}
                onAdd={() => this.setState({ showLessonForm: true, editingLesson: null })}
                onSignIn={this.handleSignIn}
                onSignOut={this.handleSignOut}
              />
            )}

            {this.state.showLessonForm && (
              <LessonForm
                lesson={this.state.editingLesson}
                onSave={this.state.editingLesson ? this.handleUpdateLesson : this.handleCreateLesson}
                onCancel={() => this.setState({ showLessonForm: false, editingLesson: null })}
              />
            )}
          </div>
        )}
      </div>
    );
  }
}

export default App;
