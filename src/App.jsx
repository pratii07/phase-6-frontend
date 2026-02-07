import React from 'react'
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import './App.css';

function App() {
  return (
    <div>
        <h1>Student Feedback Manager</h1>
        <FeedbackForm />
        <FeedbackList />

    </div>
  )
}

export default App
