// const boxes = document.querySelectorAll(".boxes");

// let currentPlayer = "X";
// let board = ["", "", "", "", "", "", "", "", ""];
// let gameActive = true;

// const winPatterns = [
//     [0,1,2],
//     [3,4,5],
//     [6,7,8],
//     [0,3,6],
//     [1,4,7],
//     [2,5,8],
//     [0,4,8],
//     [2,4,6]
// ];

// boxes.forEach((box, index) => {
//     box.addEventListener("click", () => {
//         handleClick(box, index);
//     });
// });

// function handleClick(box, index) {

//     if (board[index] !== "" || !gameActive) return;

//     board[index] = currentPlayer;
// console.log(
//     "boardplayer",board[index]

//     box.textContent = currentPlayer;

//     checkWinner();

//     currentPlayer = currentPlayer === "X" ? "O" : "X";
// }

// function checkWinner() {

//     for (let pattern of winPatterns) {

//         let a = pattern[0];
//         let b = pattern[1];
//         let c = pattern[2];

//         if (
//             board[a] &&
//             board[a] === board[b] &&
//             board[a] === board[c]
//         ) {
//             alert(currentPlayer + " Wins!");
//             gameActive = false;
//             return;
//         }
//     }

//     if (!board.includes("")) {
//         alert("Draw!");
//         gameActive = false;
//     }
// }

// function resetGame() {
//     board = ["", "", "", "", "", "", "", "", ""];
//     currentPlayer = "X";
//     gameActive = true;

//     boxes.forEach(box => {
//         box.textContent = "";
//     });
// }


const boxes = document.querySelectorAll(".boxes")

let currentPlayer = "x";
let board = ["","","","","","","","",""];
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box,index)  => {
    box.addEventListener("click", () => {
        handleClick(box,index);
    });
});  

function handleClick (box,index) {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    console.log ("boardplayer"),board[index]

    box.textContent = currentPlayer;

    checkWinner();

    currentPlayer = currentPlayer === "x" ? "O" : "x";
}

function checkWinner () {
      for (let pattern of winPatterns) {

        let a = pattern[0];
         let b = pattern[1];
        let c = pattern[2];

        if (
             board[a] &&
             board[a] === board[b] &&
             board[a] === board[c]
         ) {
             alert(currentPlayer + " Wins!");
            gameActive = false;
             return;
        }
     }


     if (!board.includes("")) {
         alert("Draw!");
         gameActive = false;


     }
     
      }

       function resetGame() {
     board = ["", "", "", "", "", "", "", "", ""];
     currentPlayer = "X";
     gameActive = true;

     boxes.forEach(box => {
         box.textContent = "";
     });

    }
