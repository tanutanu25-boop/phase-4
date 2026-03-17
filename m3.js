const API_KEY = "AIzaSyAUIyDKv_QmvBvXHD0gWA-wXKF1UjnD_oM";

const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const affirmationText = document.getElementById("affirmation");
const newBtn = document.getElementById("newBtn");

// function to fetch affirmation
const getAffirmation = async () => {

affirmationText.innerText = "Loading...";

try{

const prompt = `Give me a short one sentence positive affirmation`;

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

const affirmation = data.candidates[0].content.parts[0].text;

affirmationText.innerText = affirmation;

}

catch(error){

console.log(error);
affirmationText.innerText = "Could not load affirmation";

}

};

// Run when page loads
document.addEventListener("DOMContentLoaded", () => {
getAffirmation();
});

// Button for new affirmation
newBtn.addEventListener("click", () => {
getAffirmation();
});
