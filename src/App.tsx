import { useState } from 'react';

function Square({ value, handleClick }: any) {
  return (
    <button className='square' onClick={handleClick}>{value}</button>
  );
}

function checkWinner(squares: any) {
  const winningSquares = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [2, 4, 7],
    [3, 5, 8]
  ];
  for (let i = 0; i < winningSquares.length; i++) {
    const [a, b, c] = winningSquares[i];
    if (squares[a] == squares[b] && squares[b] == squares[c]) {
      return squares[a];
    }
  }
  return null;
}

function Board({squares, xIsNext, onPlay}: any) {
  const winner = checkWinner(squares);

  let status;
  if (winner) {
    status = 'Winner: ' + winner; 
  } else {
    status = 'Next Player: ' + (xIsNext ? 'X' : 'O');
  }

  function handleClick(i: any) {
    if (squares[i] || checkWinner(squares)) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  return (
    <>
      <div className='status'>{status}</div>
      <div className='board-row'>
        <Square value={squares[0]} handleClick={() => handleClick(0)} />
        <Square value={squares[1]} handleClick={() => handleClick(1)} />
        <Square value={squares[2]} handleClick={() => handleClick(2)} />
      </div>
      <div className='board-row'>
        <Square value={squares[3]} handleClick={() => handleClick(3)} />
        <Square value={squares[4]} handleClick={() => handleClick(4)} />
        <Square value={squares[5]} handleClick={() => handleClick(5)} />
      </div>
      <div className='board-row'>
        <Square value={squares[6]} handleClick={() => handleClick(6)} />
        <Square value={squares[7]} handleClick={() => handleClick(7)} />
        <Square value={squares[8]} handleClick={() => handleClick(8)} />
      </div>
    </>
  );
}

function Game() {
  const [currentMove, setCurrentMove] = useState(0)
  const [xIsNext, setXIsNext] = useState(currentMove % 2 === 0);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares: any) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1)
    setXIsNext(!xIsNext);
  }

  function jumpTo(move: any) {
    setCurrentMove(move);
    setXIsNext(move % 2 === 0)
  }

  const moves = history.map((squares, move) => {
    const description = move > 0 ? 'Go to move #' + move : 'Go to game start'
    return (
      <li>
        <button key={move} onClick={() => jumpTo(move)}>
          {description}
        </button>
      </li>      
    )
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board squares={currentSquares} xIsNext={xIsNext} onPlay={handlePlay}/>
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Game />
  );
}