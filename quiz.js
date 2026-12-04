
let questions = [
  ["Capital of India?", "delhi"],
  ["5 + 5?", "10"],
  ["Red Planet?", "mars"],
  ["Capital of France?", "paris"],
  ["HTML stands for?", "hypertext markup language"]
];

let score = 0;

for (let i = 0; i < questions.length; i++) {
  let answer = prompt(questions[i][0]);

  if (answer === null) answer = "";

  if (answer.trim().toLowerCase() === questions[i][1]) {
    alert("Correct!");
    score++;
  } else {
    alert("Wrong! Answer: " + questions[i][1]);
  }
}

alert("Quiz Finished! Score: " + score + "/5");
