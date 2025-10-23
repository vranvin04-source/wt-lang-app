import React, { useState } from 'react'
import useAppStore from '../../store/useAppStore'
import './LanguageTest.css'

export default function LanguageTest() {
  const selected = useAppStore(s => s.selectedLanguage)
  const questions = useAppStore(s => s.tests[selected] || [])

  const [submittedQuestions, setSubmittedQuestions] = useState({})

  const handleSubmit = (index) => {
    setSubmittedQuestions(prev => ({ ...prev, [index]: true }))
  }

  const allSubmitted = questions.length > 0 &&
    Object.keys(submittedQuestions).length === questions.length

  return (
    <div className="card">
      <h3>🧠 Test Yourself</h3>

      {questions.length === 0 && <p>No test questions available.</p>}

      {questions.map((q, index) => (
        <QuestionCard
          key={index}
          q={q}
          index={index}
          total={questions.length}
          onSubmit={() => handleSubmit(index)}
        />
      ))}

      {allSubmitted && (
        <div className="congrats-message">🎉 Congratulations! You completed the test.</div>
      )}
    </div>
  )
}

function QuestionCard({ q, index, total, onSubmit }) {
  const [answer, setAnswer] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  function checkAnswer(opt) {
    if (submitted) return
    setAnswer(opt)
    setSubmitted(true)
    onSubmit() 
  }

  return (
    <div className="question-card">
      <div className="question">{q.question}</div>

      <div className="options">
        {q.options.map(opt => (
          <button
            key={opt}
            className={`option-btn ${
              submitted
                ? opt === q.correct
                  ? 'correct'
                  : opt === answer
                  ? 'incorrect'
                  : ''
                : ''
            }`}
            onClick={() => checkAnswer(opt)}
            disabled={submitted}
          >
            {opt}
          </button>
        ))}
      </div>

      {submitted && (
        <>
          <div className="result">
            {answer === q.correct
              ? '✅ Correct!'
              : `❌ Wrong. Answer: ${q.correct}`}
          </div>
          <div className="progress">
            Question {index + 1} of {total}
          </div>
        </>
      )}
    </div>
  )
}
