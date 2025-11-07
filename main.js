//gameboard with backend logic
//array stores the values first three is row 1, row 2, row 3. empty val is "", X, O
//row = position // 3
//column = position % 3
//functions to add at that position, check if there is already a value there
//function that checks if there is a tic tac toe, or if the gameboard is full. end game when winner or full
//players alternate- x goes first, then o...
//array, moves, turn variables, gameover
//move, check for win, display board

//player object
//move
//character
//turn

function Player() {
    const id = null;
    let name = "";
    let character = "";
    let turn = false;
    const game = "";

    const makeMove = function (position) {
        this.game.handleMove(this.id, position);
    }
    return {id, character, turn, game, makeMove, name};
}

const game = (function gameBoard(){
    const board  = [];
    let players = [];
    let winner;
    let turn = 0;
    let plays = 0;
    let gameOver = false;

    const setBoard = function () {
        const boxes = document.querySelectorAll(".col");
        const reset = document.querySelector(".reset");
        console.log(this.players)
        for (const [index, box] of boxes.entries()){
            box.innerText = "";
            box.id = index;
            box.addEventListener('click', () => {
                this.players[this.turn].makeMove(box.id);
                if (this.checkWin()) {
                    const winner = document.querySelector(".winner");
                    if (this.winner === "Tie"){
                        winner.innerHTML = "Tie";
                    }
                    else{
                        winner.innerHTML = `Winner: ${this.players[this.winner].character}`;
                    }                
                }
            });
            this.board.push(box);
        }
        
        reset.addEventListener("click", () => this.resetBoard());
    };

    const resetBoard = function () {
        this.gameOver = false;
        this.turn = 0;
        this.plays = 0;
        this.winner = 0;
        console.log(this.players);
        this.players[0].turn = true;
        this.players[1].turn = false;

        const boxes = document.querySelectorAll(".col");
        const winner = document.querySelector(".winner");
        winner.innerText = "";
        for (const box of boxes) {
            box.innerText = "";
        }
    };

    const addPlayer = function (player) {
        if (players.length > 2) {
            console.log("Cannot add more players");
        }
        else {
            players.push(player);
            player.game = this;
            player.character = (players.length === 1) ? "X" : "O";
            player.turn = (players.length === 1) ? true : false;
            player.id = (players.length === 1) ? 0 : 1;
        }
    };

    const handleMove = function (id, position) {
        let success = false;
        if (!this.gameOver){
            if (position > 8 || position < 0){
                console.log("Not valid position");
            }
            else if (this.board[position].innerText !== ""){
                console.log("Cannot place there")
            }
            else if (!players[id].turn) {
                console.log("Not your turn")
            }
            else {
                this.board[position].innerText = players[id].character;
                this.players[id].turn = !this.players[id].turn;
                this.plays++;
                console.log(this.plays);
                if (id === 0) {
                    this.players[1].turn = !this.players[1].turn;
                    this.turn = 1;
                }
                else {
                    this.players[0].turn = !this.players[0].turn;
                    this.turn = 0;
                }
                success = true;
            }
        }
        return success;
    };
    
    const checkWin = function () {
        if (this.board[0].innerText === this.board[1].innerText && this.board[1].innerText === this.board[2].innerText && this.board[0].innerText !== ""){//rows
            this.gameOver = true;
            this.winner = (this.board[0].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.board[3].innerText === this.board[4].innerText && this.board[4].innerText === this.board[5].innerText && this.board[3].innerText !== "") {
            this.gameOver = true;
            this.winner = (this.board[3].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.board[6].innerText === this.board[7].innerText && this.board[7].innerText === this.board[8].innerText && this.board[6].innerText !== "") {
            this.gameOver = true;
            this.winner = (this.board[6].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.board[0].innerText === this.board[4].innerText && this.board[4].innerText === this.board[8].innerText && this.board[0].innerText !== "") {//diagonals
            this.gameOver = true;
            this.winner = (this.board[0].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.board[6].innerText === this.board[4].innerText && this.board[4].innerText === this.board[2].innerText && this.board[6].innerText !== "") {
            this.gameOver = true;
            this.winner = (this.board[6].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.board[0].innerText === this.board[3].innerText && this.board[3].innerText === this.board[6].innerText && this.board[6].innerText !== "") {//columns
            this.gameOver = true;
            this.winner = (this.board[0].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.board[1].innerText === this.board[4].innerText && this.board[4].innerText === this.board[7].innerText && this.board[7].innerText !== "") {
            this.gameOver = true;
            this.winner = (this.board[1].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.board[2].innerText === this.board[5].innerText && this.board[5].innerText === this.board[8].innerText && this.board[8].innerText !== "") {
            this.gameOver = true;
            this.winner = (this.board[2].innerText === "X") ? 0 : 1;
            console.log(this.winner);
        }
        else if (this.plays === 9) {
            this.gameOver = true;
            this.winner = "Tie";
            console.log(this.winner);
        }
        else {
            return false;
        }
        return true;
    };

    return {board, gameOver, turn, players, handleMove, addPlayer, checkWin, winner, setBoard, resetBoard, plays};
})();

const player1 = Player();
const player2 = Player();

game.addPlayer(player1);
game.addPlayer(player2);
game.setBoard();
// game.playGame();

