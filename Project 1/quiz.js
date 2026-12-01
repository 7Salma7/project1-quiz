const question = document.getElementById('question');
const choices = Array.from(document.getElementsByClassName('choice-text'));
const questionCounterText = document.getElementById('questionCounter');
const scoreText = document.getElementById('score');

let currentQuestion = {};
let acceptingAnswers = true;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];

let questions = [ 
    {
        question: "which yarn is more heat resistant?",
        choice1: "Acrylic",
        choice2: "Wool",
        choice3: "Cotton",
        choice4: "Silk",
        answer: 2
    },
    {
        question: "which yarn is generally cheaper?",
        choice1: "Acrylic",
        choice2: "Wool",
        choice3: "Milk yarn",
        choice4: "Cotton",
        answer: 1
    },
    {
        question: "which yarn is artificially made?",
        choice1: "Silk",
        choice2: "Wool",
        choice3: "Acrylic",
        choice4: "Cotton",
        answer: 3
    },
    {
        question: "which yarn is made from the hair of animals?",
        choice1: "Acrylic",
        choice2: "Wool",
        choice3: "Cotton",
        choice4: "Silk",
        answer: 2
    },
    {
        question: "which yarn is made from the cocoons of silkworms?",
        choice1: "Acrylic",
        choice2: "Wool",
        choice3: "Cotton",
        choice4: "Silk",
        answer: 4
    },
    {
        question: "how much does the average ball of yarn weigh?",
        choice1: "50g",
        choice2: "100g",
        choice3: "200g",
        choice4: "250g",
        answer: 2
    },
    {
        question: "what does ply mean in yarn?",
        choice1: "the thickness of the yarn",
        choice2: "the number of strands twisted together to make the yarn",
        choice3: "the length of the yarn",
        choice4: "the color of the yarn",
        answer: 2
    },
    {
        question: "how long ago was yarn first used?",
        choice1: "10,000 years ago",
        choice2: "5,000 years ago",
        choice3: "25,000 years ago",
        choice4: "34,000 years ago",
        answer: 4
    },
    {
        question: "can yarn be made from recycled materials?",
        choice1: "Yes",
        choice2: "No",
        choice3: "Only some types of yarn",
        choice4: "Only natural fibers",
        answer: 3
    },
    {
        question: "which yarn is the softest?",
        choice1: "Acrylic",
        choice2: "Wool",
        choice3: "Cotton",
        choice4: "Silk",
        answer: 4
    }
];

const MAX_QUESTIONS = 10;



startQuiz = () => {
    questionCounter = 0;
    score = 0;
    availableQuestions = [ ...questions];
    getNewQuestion();
  
}

getNewQuestion = () => {
    if(availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        localStorage.setItem('mostRecentScore', score);
        return window.location.assign('/end.html');
    }
    questionCounter++;
    
    questionCounterText.innerText = `${questionCounter}/${MAX_QUESTIONS}`;
    
    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    question.innerText = currentQuestion.question;

    choices.forEach(choice => {
        const number = choice.dataset["number"];
        choice.innerText = currentQuestion["choice" + number];
    });
    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;

};

choices.forEach(choice => {
    choice.addEventListener("click", e => {
        if(!acceptingAnswers) return;
    
        acceptingAnswers = false;
        const selectedChoice = e.target;
        const selectedAnswer = selectedChoice.dataset["number"];
        

        const classToApply = selectedAnswer == currentQuestion.answer ? "correct" : "incorrect";

        const savedAnswers = JSON.parse(localStorage.getItem('quizAnswers')) || [];
        savedAnswers.push({
            question: currentQuestion.question,
            selectedAnswer: currentQuestion["choice" + selectedAnswer],
            correctAnswer: currentQuestion["choice" + currentQuestion.answer]
        });
        localStorage.setItem('quizAnswers', JSON.stringify(savedAnswers));

       


        if(classToApply === "correct") {
            incrementScore(1);
        }
        selectedChoice.parentElement.classList.add(classToApply);  
   
        setTimeout(() => { 
             selectedChoice.parentElement.classList.remove(classToApply);
            getNewQuestion();

         }, 1000);
        });
    });

    incrementScore = num => {
        score += num;
        scoreText.innerText = score;
    };

startQuiz();




