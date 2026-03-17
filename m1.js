const API_KEY = "AIzaSyCVg8dLoAg8O2H1uALkKgFLPbgJYyBGiCg";

const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const jokeBtn = document.getElementById("jokeBtn");
const jokeBox = document.getElementById("jokeBox");

jokeBtn.addEventListener("click", async () => {

jokeBox.innerText = "Generating joke...";

try{

const prompt = `Tell me a short, clean funny joke`;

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

const joke = data.candidates[0].content.parts[0].text;

jokeBox.innerText = joke;

}

catch(error){

console.log(error);
jokeBox.innerText = "Error generating joke";

}

});
