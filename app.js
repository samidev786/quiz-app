var mainQues = document.getElementById("main-ques");
// options 
var optionContainer = document.getElementById("option-container");
var optionA = document.getElementById("optionA");
var optionB = document.getElementById("optionB");
var optionC = document.getElementById("optionC");
var optionD = document.getElementById("optionD");
// buttons 
var submitBtn = document.getElementById("submitBtn");
var strtBtn = document.getElementById("strtBtn")
var restrtBtn = document.getElementById("restrtBtn");
var options = document.getElementsByClassName("opt");
var btnArr = Array.from(options)
 
// data 
const quizData = [
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    optionA: "<!-- -->",
    optionB: "//",
    optionC: "/* */",
    optionD: "**",
    correct: "//"
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    optionA: "String",
    optionB: "Number",
    optionC: "Float",
    optionD: "Boolean",
    correct: "Float"
  },
  {
    question: "How do you declare a variable in JavaScript?",
    optionA: "variable x;",
    optionB: "v x;",
    optionC: "var x;",
    optionD: "dim x;",
    correct: "var x;"
  },
  {
    question: "What will 2 + '2' output in JavaScript?",
    optionA: "4",
    optionB: "22",
    optionC: "NaN",
    optionD: "Error",
    correct: "22"
  },
  {
    question: "Which function is used to print something in the browser console?",
    optionA: "console.write()",
    optionB: "console.print()",
    optionC: "console.log()",
    optionD: "print.console()",
    correct: "console.log()"
  }
];


strtBtn.addEventListener("click",()=>{
  // on the click of start button 

  // first maintain the html structure 
  strtBtn.classList.add("hide");
  optionContainer.classList.remove("hide");
  submitBtn.classList.remove("hide");

// then execute this function 
  showFunc();
})

var i = 0;
// now track user choice 
var userChoice = ""
const showFunc = () => {
  btnArr.forEach(b => b.classList.remove("selected"));
  userChoice = ""
  mainQues.innerText = quizData[i].question;
  optionA.innerText = quizData[i].optionA;
  optionB.innerText = quizData[i].optionB;
  optionC.innerText = quizData[i].optionC;
  optionD.innerText = quizData[i].optionD;
  

}

btnArr.forEach((btn)=>{
btn.addEventListener("click",()=>{
  userChoice = ""
  userChoice = btn.innerText
 btnArr.forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  // for checking 
  console.log(userChoice)
})
})


var score = 0;
submitBtn.addEventListener("click", () => {
  if (i === quizData.length - 1) {
    if (userChoice == "") {
      alert(`plz select an option to continue`);
    } else {
      // ✅ last question ka bhi check karo
      if (userChoice == quizData[i].correct) {
        score++;
      }

      mainQues.innerText = `Quiz Completed\nYou Scored ${score}/${quizData.length}`;
      optionContainer.classList.add("hide");
      submitBtn.classList.add("hide");
      restrtBtn.classList.remove("hide");
    }
  } else {
    if (userChoice == "") {
      alert(`plz select an option to continue`);
    } else {
      if (userChoice == quizData[i].correct) {
        score++;
      }
      i++;
      showFunc();
    }
  }
});


restrtBtn.addEventListener("click",()=>{
  
  restrtBtn.classList.add("hide");
  optionContainer.classList.remove("hide");
  submitBtn.classList.remove("hide");
  score = 0;
  userChoice = ""
  i = 0;
  showFunc();
})