import './App.css'
import StudentMarks from './StudentMarks'

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Student Marks — Table with Sorting & Filtering</h1>
        <p className="subtitle">Interactive table: sort columns and filter by subject or score range.</p>
      </header>

      <main>
        <section className="left">
          <StudentMarks />
        </section>

        <aside className="right">
          <h3>Assignment Image</h3>
          <p>I've added a generated SVG at <code>/public/assignment.svg</code>; it displays below.</p>
          <img src="/assignment.svg" alt="assignment" className="assignment-image" />
        </aside>
      </main>
    </div>
  )
}

export default App
