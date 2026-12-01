
const mostRecentScore = localStorage.getItem('mostRecentScore');
const finalScore = document.getElementById("finalScore");

finalScore.innerText = mostRecentScore;






const resultsContainer = document.getElementById('results');
const savedAnswers = JSON.parse(localStorage.getItem('quizAnswers')) || [];

savedAnswers.forEach((answer, index) => {
    const resultDiv = document.createElement('div');
    resultDiv.classList.add('answer');
    resultDiv.innerHTML = `
        <p><strong>Question ${index + 1}:</strong> ${answer.question}</p>
        <p>Your Answer: <span class="${answer.selectedAnswer === answer.correctAnswer ? 'correct' : 'incorrect'}">${answer.selectedAnswer}</span></p>
        <p>Correct Answer: <span class="correct">${answer.correctAnswer}</span></p>
    `;
    resultsContainer.appendChild(resultDiv);
});


localStorage.removeItem('quizAnswers');