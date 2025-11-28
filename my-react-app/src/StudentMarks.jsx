import { useMemo, useState } from 'react'
import './App.css'

const initialData = [
  { id: 1, name: 'Alice', subject: 'Math', score: 88 },
  { id: 2, name: 'Bob', subject: 'Science', score: 74 },
  { id: 3, name: 'Charlie', subject: 'English', score: 92 },
  { id: 4, name: 'Diana', subject: 'Math', score: 65 },
  { id: 5, name: 'Ethan', subject: 'Science', score: 81 },
  { id: 6, name: 'Fiona', subject: 'English', score: 77 },
  { id: 7, name: 'George', subject: 'Math', score: 95 },
]

export default function StudentMarks() {
  const [data] = useState(initialData)
  const [sortBy, setSortBy] = useState({ key: 'name', dir: 'asc' })
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [minScore, setMinScore] = useState('')
  const [maxScore, setMaxScore] = useState('')

  const subjects = useMemo(() => {
    return ['All', ...Array.from(new Set(data.map((d) => d.subject)))]
  }, [data])

  function toggleSort(key) {
    setSortBy((s) => {
      if (s.key === key) return { key, dir: s.dir === 'asc' ? 'desc' : 'asc' }
      return { key, dir: 'asc' }
    })
  }

  const filtered = useMemo(() => {
    return data
      .filter((r) => (subjectFilter === 'All' ? true : r.subject === subjectFilter))
      .filter((r) => (minScore === '' ? true : r.score >= Number(minScore)))
      .filter((r) => (maxScore === '' ? true : r.score <= Number(maxScore)))
      .sort((a, b) => {
        const k = sortBy.key
        const av = a[k]
        const bv = b[k]
        if (av === bv) return 0
        const order = av > bv ? 1 : -1
        return sortBy.dir === 'asc' ? order : -order
      })
  }, [data, subjectFilter, minScore, maxScore, sortBy])

  return (
    <div className="student-marks">
      <div className="controls">
        <label>
          Subject:
          <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label>
          Min score:
          <input
            type="number"
            placeholder="Min"
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
          />
        </label>

        <label>
          Max score:
          <input
            type="number"
            placeholder="Max"
            value={maxScore}
            onChange={(e) => setMaxScore(e.target.value)}
          />
        </label>

        <button onClick={() => { setSubjectFilter('All'); setMinScore(''); setMaxScore('') }}>
          Reset
        </button>
      </div>

      <table className="marks-table">
        <thead>
          <tr>
            <th onClick={() => toggleSort('name')}>Name {sortBy.key === 'name' ? (sortBy.dir === 'asc' ? '↑' : '↓') : ''}</th>
            <th onClick={() => toggleSort('subject')}>Subject {sortBy.key === 'subject' ? (sortBy.dir === 'asc' ? '↑' : '↓') : ''}</th>
            <th onClick={() => toggleSort('score')}>Score {sortBy.key === 'score' ? (sortBy.dir === 'asc' ? '↑' : '↓') : ''}</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.subject}</td>
              <td>{r.score}</td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={3} style={{ textAlign: 'center' }}>
                No results
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
