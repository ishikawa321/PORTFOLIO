// Representative AI game position, using the original CheckMate piece artwork.
const position = [
  ["br", "", "bb", "bq", "bk", "bb", "bn", "br"],
  ["bp", "bp", "bp", "bp", "", "bp", "bp", "bp"],
  ["", "", "bn", "", "", "", "", ""],
  ["", "", "", "", "bp", "", "", ""],
  ["", "", "", "", "wp", "", "", ""],
  ["", "", "", "", "", "wn", "", ""],
  ["wp", "wp", "wp", "wp", "", "wp", "wp", "wp"],
  ["wr", "wn", "wb", "wq", "wk", "wb", "", "wr"],
];

export default function ChessPreview() {
  return (
    <div className="chess-screen" role="img" aria-label="CheckMate board preview: playing white against the AI after e4, e5, Nf3, Nc6">
      <div className="chess-screen-heading" aria-hidden="true"><strong>CheckMate</strong><span>VS AI</span></div>
      <div className="chess-player" aria-hidden="true"><span>Chess AI <small>Normal</small></span><b>09:48</b></div>
      <div className="chess-board-preview" aria-hidden="true">
        {position.flatMap((row, rank) => row.map((piece, file) => (
          <span className={`chess-square ${(rank + file) % 2 ? "dark-square" : "light-square"}${(rank === 0 && file === 1) || (rank === 2 && file === 2) ? " last-move" : ""}`} key={`${rank}-${file}`}>
            {piece && <img src={`/projects/chess/${piece}.png`} alt="" width="48" height="48" />}
          </span>
        )))}
      </div>
      <div className="chess-files" aria-hidden="true">{"abcdefgh".split("").map(file => <span key={file}>{file}</span>)}</div>
      <div className="chess-player" aria-hidden="true"><span>You <small>White</small></span><b>09:52</b></div>
      <div className="chess-turn" aria-hidden="true"><i /> Your turn <span>Board preview</span></div>
    </div>
  );
}
