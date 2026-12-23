# Rock Paper Scissors

The popular Rock Paper Scissors game coded in JavaScript, built as part of [The Odin Project's Foundations course](https://www.theodinproject.com/lessons/foundations-rock-paper-scissors).

## Overview

- `app.js` includes four main functions:
  - `getComputerChoice` returns a random choice from the three options "rock, paper, scissors".
  - `playRound` compares computer and human choices and return the round winner (`tie` or `computer` or `human`) and result message .
  - `playGame` handles user interactions, updates scores, displays round results and the final winner.
- Players choose using buttons instead of prompts.
- The game end when either player reaches `5` points.
- A restart button allows players to start a new game.

## Scoring

- Win: +1 point.
- Loss: +1 point for the computer.
- Tie: 0 points.

## Project Structure

```text
rock-paper-scissors/
├── index.html
├── style.css
├── app.js
└── README.md
```

## How to play

- **Live site:** [Rock Paper Scissors](https://zeinazayed4.github.io/rock-paper-scissors/)
  - Click one of the Rock, Paper, or Scissors buttons to make your choice.
  - The computer randomly selects its choice.
  - The round result and scores are displayed on the page.
  - The first player that reaches 5 points wins.
  - Click the restart button to play again.
- **Locally:** clone this repo and open `index.html` in your web browser.
