import { useState } from "react";

export default function App() {
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [streak, setStreak] = useState(0);

  const options = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️",
  };

  const choices = Object.keys(options);

  const playGame = (choice) => {
    const randomChoice = choices[Math.floor(Math.random() * 3)];

    setUserChoice(choice);
    setComputerChoice(randomChoice);

    if (choice === randomChoice) {
      setResult("It's a draw!");
      setStreak(0);
    } else if (
      (choice === "rock" && randomChoice === "scissors") ||
      (choice === "paper" && randomChoice === "rock") ||
      (choice === "scissors" && randomChoice === "paper")
    ) {
      setResult("You win!");
      setStreak((prev) => prev + 1);
    } else {
      setResult("Computer wins!");
      setStreak(0);
    }
  };

  return (
    <div>
      <h1>Rock Paper Scissors</h1>

      {choices.map((choice) => (
        <button key={choice} onClick={() => playGame(choice)}>
          {options[choice]} {choice}
        </button>
      ))}

      <h2>
        You: {options[userChoice]} {userChoice}
      </h2>
      <h2>
        Computer: {options[computerChoice]} {computerChoice}
      </h2>
      <h2>Result: {result}</h2>
      <h2>Streak: {streak}</h2>
    </div>
  );
}