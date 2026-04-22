import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GRID_SIZE, INITIAL_SPEED } from '../constants';

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: 0 });
    directionRef.current = { x: 0, y: 0 };
    setScore(0);
    setGameOver(false);
    setIsStarted(false);
    setFood(generateFood([{ x: 10, y: 10 }]));
  };

  const startGame = () => {
    setDirection({ x: 1, y: 0 });
    directionRef.current = { x: 1, y: 0 };
    setIsStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }

      if (!isStarted && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        startGame();
      }

      const { x, y } = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isStarted]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (gameOver || !isStarted) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const currentDirection = directionRef.current;
        const newHead = {
          x: head.x + currentDirection.x,
          y: head.y + currentDirection.y,
        };

        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          if (score > highScore) setHighScore(score);
          return prevSnake;
        }

        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          if (score > highScore) setHighScore(score);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [direction, food, generateFood, gameOver, score, highScore, isStarted]);

  const cellSize = 16;
  
  return (
    <section className="jarring-box flex flex-col items-center justify-center relative p-8 w-full max-w-lg aspect-square mt-2 mx-auto">
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 text-[8px] sm:text-[10px] pixel-font text-[#0ff] z-20">
        {'>'} EXEC: SNAKE.EXE
      </div>
      
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 text-right flex flex-col items-end gap-2 sm:gap-4 z-20">
        <div>
          <div className="text-[10px] sm:text-xs pixel-font text-[#0ff]">SCORE:{score.toString().padStart(4, '0')}</div>
        </div>
        <div>
          <div className="text-[10px] sm:text-xs pixel-font text-[#f0f]">HIGH:{highScore.toString().padStart(4, '0')}</div>
        </div>
      </div>

      <div className="relative overflow-hidden flex-shrink-0 mt-8" 
           style={{
             width: `${GRID_SIZE * cellSize}px`,
             height: `${GRID_SIZE * cellSize}px`,
             backgroundColor: '#000',
             border: '2px dashed #f0f'
           }}
      >
        {/* Food */}
        <div
          className="absolute cell-food z-10"
          style={{
            width: `${cellSize}px`,
            height: `${cellSize}px`,
            left: `${food.x * cellSize}px`,
            top: `${food.y * cellSize}px`,
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute ${isHead ? 'cell-head z-10' : 'cell-snake'}`}
              style={{
                width: `${cellSize}px`,
                height: `${cellSize}px`,
                left: `${segment.x * cellSize}px`,
                top: `${segment.y * cellSize}px`,
              }}
            />
          );
        })}

        {/* Overlays */}
        {!isStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-4 z-20">
            <h2 className="text-sm sm:text-lg text-[#0ff] pixel-font mb-6 glitch" data-text="AWAITING INPUT">AWAITING INPUT</h2>
            <div className="flex flex-col gap-4 opacity-80 text-[8px] sm:text-[10px] pixel-font text-[#f0f]">
              <span>[W,A,S,D] OR [ARROWS]</span>
              <span className="animate-pulse">INITIATE SEQUENCE</span>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-4 z-20">
            <h2 className="text-lg sm:text-xl text-[#f0f] pixel-font mb-6 glitch" data-text="FATAL ERROR">FATAL ERROR</h2>
            <div className="text-[#0ff] text-[10px] sm:text-xs mb-8 pixel-font">FINAL_SCORE: {score}</div>
            <button
              onClick={resetGame}
              className="jarring-btn px-4 py-3 text-[10px] sm:text-xs"
            >
              REBOOT
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
