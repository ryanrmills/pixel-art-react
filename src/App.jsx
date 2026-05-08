import { useState } from "react";
import './App.css'

const GRID_SIZE = 16;
const DEFAULT_COLOR = "#ffffff";

function makeEmptyGrid() {
  return Array.from({ length: GRID_SIZE }, () =>
    Array(GRID_SIZE).fill(DEFAULT_COLOR),
  );
}

export default function App() {
  const [grid, setGrid] = useState(makeEmptyGrid);

  const [currentColor, setCurrentColor] = useState(DEFAULT_COLOR);

  const [isDrawing, setIsDrawing] = useState(false);

  const PRESETS = [
    '#000000', '#ffffff', '#e63946', '#f1a208', '#ffd166',
    '#06d6a0', '#118ab2', '#7209b7', '#f72585', '#ff8500',
  ]

  function paint(row, col){
    const next = grid.map(r => r.slice());

    next[row][col] = currentColor;

    setGrid(next)
  }

  function clearGrid(){
    setGrid(makeEmptyGrid);
  }
  
  return (
    <div 
      className="pixel-art"
      onMouseUp={() => setIsDrawing(false)}
    >
      <h1>Pixel Art Editor</h1>
      <label className="pixel-tools">
        Color
        <input
          type="color"
          value={currentColor}
          onChange={e => setCurrentColor(e.target.value)}
        />
      </label>
      <div className="pixel-presets">
        {PRESETS.map(c => (
          <button
            key={c}
            className={'preset' + (c === currentColor ? ' selected' : '')}
            style={{ background: c }}
            onClick={() => setCurrentColor(c)}
          />
        ))}
      </div>
      <div
        className="pixel-grid"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`}}
        onMouseDown={() => setIsDrawing(true)}
        onMouseUp={() => setIsDrawing(false)}
        onMouseLeave={() => setIsDrawing(false)}
      >
        {grid.map((row, r) => 
          row.map((color, c) => (
            <button 
              key={`${r}-${c}`}
              className="pixel"
              style={{ background: color}}
              onMouseDown={() => paint(r,c)}
              onMouseEnter={() => {
                if (isDrawing) paint(r,c);
              }}
              onDragStart={(e) => e.preventDefault()}
            />
          ))
        )}
      </div>
      <button onClick={clearGrid} className="clear-btn">Clear</button>
    </div>
  );
}