import { useState, useEffect } from 'react';
function App() {
    const [Categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('');
    const [questions, setQuestions] = useState([]);
    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        const response = await fetch('https://opentdb.com/api_category.php'); 
        const data = await response.json();
        setCategories(data.trivia_categories);
    };

    const startQuiz = async () => {
        const response = await fetch(
            `https://opentdb.com/api.php?amount=${amount}&category=${selectedCategory}&difficulty=${difficulty}&type=${type}`
        );
        const data = await response.json();
        setQuestions(data.results);
    };
    return (
        <div>
            <h1>Quiz</h1>
            <input
                type="number"
                placeholder="Number of questions"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <br />
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value="">Select Category</option>
                {Categories.map((category) => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
            </select>
            <br />
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="">Select Difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
            </select>
            <br />
            <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">Any Type</option>
                <option value="multiple">Multiple Choice</option>
                <option value="boolean">True / False</option>
            </select>
            <br />
            <button onClick={startQuiz}>Start Quiz</button>
            <h2>Questions</h2>
                {questions.map((question, index) => (
                <div key={index}>
                <p>{index + 1}. {question.question}</p>
                
                </div>

            ))}
        </div>
    );
}
export default App;