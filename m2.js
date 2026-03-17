const API_KEY = "AIzaSyC8Q01xG2raHWvshnwmwuM4YLrMHp8uWgw";

const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const quizBtn = document.getElementById("quizBtn");

quizBtn.addEventListener("click", async () => {

let topic = document.getElementById("topicInput").value;

let questionBox = document.getElementById("question");
let answerBox = document.getElementById("answer");

if(topic === ""){

questionBox.innerText = "Please enter a topic";
return;

}

questionBox.innerText = "Generating question...";
answerBox.innerText = "...";

try{

// Template literal for prompt
const prompt = `Create one simple quiz question and answer about ${topic}. Format: Question: ... Answer: ...`;

const response = await fetch(API_URL,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
contents:[
{
parts:[
{text:prompt}
]
}
]
})

});

const data = await response.json();

// destructuring
const { candidates } = data;

const text = candidates[0].content.parts[0].text;

const parts = text.split("Answer:");

const question = parts[0].replace("Question:","").trim();
const answer = parts[1].trim();

questionBox.innerText = question;
answerBox.innerText = answer;

}

catch(error){

console.log(error);
questionBox.innerText = "Error generating quiz";

}

});
