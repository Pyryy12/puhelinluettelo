import { useState } from 'react'

const Button = ({ onClick, text }) => (
<button onClick={onClick}>{text}</button>
)

const StatisticLine = ({ text, value }) => (
<p>{text} {value}</p>
)

const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad

  if (good + neutral + bad === 0) {
    return <p>No feedback given</p>
  }

  const average = (good - bad) / all
  const positive = (good / all) * 100
  return (

<div>
<StatisticLine text="good" value={good} />
<StatisticLine text="neutral" value={neutral} />
<StatisticLine text="bad" value={bad} />
<StatisticLine text="all" value={all} />
<StatisticLine text="average" value={average} />
<StatisticLine text="positive" value={`${positive} %`} />
</div>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)


  return (
    <div>
      <h1>Give feedback</h1>
      <button onClick={() => setGood(good + 1)}>good</button>
      <button onClick={() => setNeutral(neutral + 1)}>neutral</button>
      <button onClick={() => setBad(bad + 1)}>bad</button>
      <h1>Statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )

}

export default App