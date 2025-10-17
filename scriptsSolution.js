let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns

//initalize the game by setting the value inside next-lbl to nextPlayer
document.getElementById('next-lbl').innerText = nextPlayer;

//This call will create the buttons needed for the gameboard.
createGameBoard()

function createGameBoard()
{
    // Programatically add a button with square brackets enclosing an empty space to each cell in the gameboard
for (let i = 1; i <= 9; i++){
    let cell = document.getElementById('c' + i);
    let button = document.createElement('button');
    button.innerText = '[ ]';
    cell.appendChild(button);
}

    // Programatically add 'takeCell' as an event listener to all the buttons on the board
    let btns = document.querySelectorAll('button');

    for (let i=0; i<btns.length; i++)
    {
        btns[i].addEventListener('click',takeCell);
    }
}

// This function will be used to respond to a click event on any of the board buttons.
function takeCell(event)
{
 
    let button = event.target;

    button.innerText = '[ ]' + nextPlayer + '[ ]';

    // Make sure the button is clickable only once (I didn't mention how to do that, look it up :) )

    button.disabled = true;

    if (nextPlayer === 'X')
    {
        nextPlayer = 'O';
    }else{
        nextPlayer = 'X';
    }
    document.getElementById('next-lbl').innerText = nextPlayer;

    if (isGameOver())
    {
        document.getElementById('game-over-lbl').innerHTML = '<h1>Game Over</h1>';
    }

    // I'll leave declaring the winner for your intrinsic motivation, it's not required for this assignment 
}

function isGameOver()
{
    let btns = document.querySelectorAll('button');
    for (let i = 0; i < btns.length; i++)
    {
        if (btns[i].disabled === false)
        {
            return false;
        }
    }
    return true;
}