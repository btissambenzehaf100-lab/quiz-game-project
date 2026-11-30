let playerName = prompt("what is your name?", "");
function welcome(playerName = "guest") {
    if (playerName === "" || playerName === null) {
        alert("welcome guest to the quiz");
    }
    else {
        alert("Welcome " + playerName + " to the Quiz Game");
    }
}
welcome(playerName);

function showInstructions() {
    alert("Answer all the questions to get your final score");
}
showInstructions();

let questions = [
    {
        id: 1,
        question: "what is the capital of france?",
        correctAnswer: "paris",
    },
    {
        id: 2,
        question: "How many planets are in the solar system?",
        correctAnswer: "8",
    },
    {
        id: 3,
        question: "What is the capital of Japan?",
        correctAnswer: "tokyo",
    },
    {
        id: 4,
        question: "What is the largest ocean in the world?",
        correctAnswer: "pacific",
    },
    {
        id: 5,
        question: "Which planet is known as the Red Planet?",
        correctAnswer: "mars",
    },
    {
        id: 6,
        question: "Which number is greater than 10 and less than 20?",
        correctAnswer: function (quiz1) {
            return quiz1 > 10 && quiz1 < 20;
        },
    },
    {
        id: 7,
        question: "Which of these animals can fly: eagle, lion, parrot?",
        correctAnswer: function (quiz2) {
            return quiz2 === "eagle" || quiz2 === "parrot";
        },
    },
    {
        id: 8,
        question: "Which of these numbers is NOT even : 12, 7, 8",
        correctAnswer: function (quiz3) {
            return !(quiz3 % 2 == 0);
        },
    },
];

let answers = [];

function askQuestion(question) {
    let answer = prompt(question, "");
    answers.push(answer);
    return answer;
};

function checkAnswer(answer, correctAnswer) {
    let correctOrNot;

    if (typeof correctAnswer === "function") {
        correctOrNot = correctAnswer(answer);
    }

    else {
        correctOrNot = correctAnswer === answer;
    };

    return correctOrNot;

};

function showResult(score, totalQuestions,playerName) {
    let finalResult = "your score is ; " + score + "/" + totalQuestions;
    console.log(finalResult);
    alert(finalResult);

    let message;
    if (score === totalQuestions) {
        message = "great";
    }
    else if (score >= 4) {
        message = "good"
    }
    else {
        message = "try again!"
    };

    alert(message + " " +playerName);
    console.log(message, playerName);
};

function quiz(question, correctAnswer) {

    let answer = askQuestion(question);

    let correctOrNot = checkAnswer(answer, correctAnswer);

    /* let answer = prompt(question, "");
        answers.push(answer);*/ //actions en F askQuestion.
    /*let correctOrNot;

    if (typeof correctAnswer === "function") {
        correctOrNot = correctAnswer(answer)
    }

    else {
        correctOrNot = correctAnswer === answer;
    };*/ //action en F chechAnswer.


    if (correctOrNot) { // (ansewr === correctAnswer a remplace par correctOrNot)
        console.log("correct");
        return true;
    }

    else {
        console.log("wrong");
        return false;
    }
};

/*quiz("what is the capital of france?", "paris");
quiz("How many planets are in the solar system?", "8");
quiz("What is the capital of Japan?", "tokyo");
quiz("What is the largest ocean in the world?", "pacific");
quiz("Which planet is known as the Red Planet?", "mars");*/

/*function quizAnd() {
    let quiz1 = prompt("Which number is greater than 10 and less than 20?", "")
    answers.push(quiz1)
    if (quiz1 > 10 && quiz1 < 20) {
        console.log("correct");
    }
    else {
        console.log("wrong");
    }
};

quizAnd();

function quizOr() {
    let quiz2 = prompt("Which of these animals can fly: eagle, lion, parrot?", "")
    answers.push(quiz2)
    if (quiz2 === "eagle" || quiz2 === "parrot") {
        console.log("correct");
    }
    else {
        console.log("wrong");
    }
};
quizOr();

function quizNot() {
    let quiz3 = prompt("Which of these numbers is NOT even : 12, 7, 8", "")
    answers.push(quiz3)
    if (!(quiz3 % 2 == 0)) {
        console.log("correct");
    }
    else {
        console.log("wrong");
    }
};
quizNot();*/

let score = 0;

for (let i = 0; i < questions.length; i++) {
    let result = quiz(questions[i].question, questions[i].correctAnswer);
    if (result === true) { //or if result(boolean)
        score++;
    }
};

showResult(score, questions.length ,playerName);

//console.log(score); remplacer par le call F showResult.

/*let finalResult = "your score is ; " + score + "/" + questions.length;

console.log(finalResult);
alert(finalResult);

let message;
if (score === questions.length) {
    message = "great";
}
else if (score >= 4) {
    message = "good"
}
else {
    message = "try again!"
};

alert(message+ playerName);
console.log(message, playerName);*/ //deplacer dans F show result et length remplace par variable fix.

//console.log(answers);





