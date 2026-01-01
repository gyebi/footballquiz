const ghanaFootballQuestions = [
  {
    question: "What is the nickname of Ghana’s national men’s football team?",
    answers: [
      { text: "The Black Stars", correct: true },
      { text: "The Super Eagles", correct: false },
      { text: "The Atlas Lions", correct: false },
      { text: "The Lions of Teranga", correct: false }
    ]
  },
  {
    question: "Which year did Ghana first qualify for the FIFA World Cup?",
    answers: [
      { text: "2002", correct: false },
      { text: "2006", correct: true },
      { text: "2010", correct: false },
      { text: "2014", correct: false }
    ]
  },
  {
    question: "At which World Cup did Ghana reach the quarter-finals?",
    answers: [
      { text: "2006", correct: false },
      { text: "2010", correct: true },
      { text: "2014", correct: false },
      { text: "2022", correct: false }
    ]
  },
  {
    question: "Which Ghanaian striker is the all-time top scorer for the national team?",
    answers: [
      { text: "Andre Ayew", correct: false },
      { text: "Tony Yeboah", correct: false },
      { text: "Asamoah Gyan", correct: true },
      { text: "Jordan Ayew", correct: false }
    ]
  },
  {
    question: "Which Ghanaian football legend won the African Footballer of the Year award three times?",
    answers: [
      { text: "Michael Essien", correct: false },
      { text: "Abedi Pele", correct: true },
      { text: "Sulley Muntari", correct: false },
      { text: "Stephen Appiah", correct: false }
    ]
  },
  {
    question: "Which stadium is commonly used by the Black Stars for home matches in Accra?",
    answers: [
      { text: "Cape Coast Stadium", correct: false },
      { text: "Tamale Stadium", correct: false },
      { text: "Accra Sports Stadium", correct: true },
      { text: "Baba Yara Stadium", correct: false }
    ]
  },
  {
    question: "Which club is based in Kumasi and is one of Ghana’s most successful football teams?",
    answers: [
      { text: "Hearts of Oak", correct: false },
      { text: "Asante Kotoko", correct: true },
      { text: "Medeama SC", correct: false },
      { text: "Dreams FC", correct: false }
    ]
  },
  {
    question: "Which Ghana Premier League club is the biggest rival of Asante Kotoko?",
    answers: [
      { text: "Medeama SC", correct: false },
      { text: "Great Olympics", correct: false },
      { text: "Hearts of Oak", correct: true },
      { text: "Berekum Chelsea", correct: false }
    ]
  },
  {
    question: "Which Ghanaian midfielder famously played for Chelsea FC?",
    answers: [
      { text: "Sulley Muntari", correct: false },
      { text: "Thomas Partey", correct: false },
      { text: "Michael Essien", correct: true },
      { text: "Kwadwo Asamoah", correct: false }
    ]
  },
  {
    question: "Which position does Thomas Partey primarily play?",
    answers: [
      { text: "Defender", correct: false },
      { text: "Goalkeeper", correct: false },
      { text: "Midfielder", correct: true },
      { text: "Striker", correct: false }
    ]
  }
];


const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answersBtn");
const nextQuestion = document.getElementById("next-btn");

let currentQuestionIndex= 0;
let score = 0;
let quizEnded = false;

function startQuiz(){

    currentQuestionIndex = 0;
    score = 0;
    quizEnded = false;
    nextQuestion.innerHTML = "Next Question";
    loadQuestion();
}

function loadQuestion(){

    resetState();

    let currentQuestion = ghanaFootballQuestions[currentQuestionIndex];
    let questionNumber = currentQuestionIndex + 1;

    questionElement.innerHTML=questionNumber + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn")
        answerButton.appendChild(button);
         if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
       
    });

}

function resetState(){
    
    nextQuestion.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild)
    }
}


function selectAnswer(e){

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;

    } else {
        selectedBtn.classList.add("incorrect")
    }

    Array.from(answerButton.children).forEach(button =>{

        if (button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;

    })
    nextQuestion.style.display = "block";
}


function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${ghanaFootballQuestions.length} !`;
    nextQuestion.innerHTML = "Play Again";
    nextQuestion.style.display = "block";

    quizEnded = true;

}


function handleNextButton(){

    currentQuestionIndex++;

    if (currentQuestionIndex < ghanaFootballQuestions.length){

        loadQuestion();
    } else {

        showScore();

    }

}


nextQuestion.addEventListener("click", () =>{

    if(quizEnded){
        startQuiz();
        return;
    }

    if(currentQuestionIndex < ghanaFootballQuestions.length){
        
        handleNextButton(); 

    } else{

       showScore();

    } 


});

startQuiz()