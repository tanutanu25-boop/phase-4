
const API_KEY = "AIzaSyBChii1hoBVHKZacVbgQnhzd1q2Vzeqj4U";


const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;



async function askAI(){

const question = document.getElementById("question").value;

const output = document.getElementById("answer");

if(question === ""){

output.innerText = "Please enter a question";

return;

}

output.innerText = "Thinking...";


try{

const response = await fetch(GEMINI_URL,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

contents:[
{
parts:[
{text:question}
]
}
]

})

});

const data = await response.json();

const answer = data.candidates[0].content.parts[0].text;

output.innerText = answer;

}

catch(error){

output.innerText = "Error getting answer";

console.log(error);

}

}




let myPromise=new Promise(function(resolve,reject){
    let order=true;
    if (order){
        resolve("order done");
    }else
        reject("not done");
});
myPromise.then(result=>{
    console.log(result);
})
.catch(error=>{
    console.log(error);
})
