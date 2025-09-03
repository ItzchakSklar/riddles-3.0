import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Riddle } from "../types/Riddle";

export default function Game() {
  const [card, setCard] = useState<ReactNode | null>(null);
  const [riddle, setRiddle] = useState<Riddle | null>(null);
  const [riddles, setRiddles] = useState<Riddle[]>([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   getRiddels().then((data) => {
  //     setRiddles(data);
  //     if (data.length > 0) {
  //       setRiddle(data[0]);
  //     }
  //     setLoading(false);
  //   });
  // }, []);
  
  // useEffect(() => {
  //   if (loading) {
  //     setCard(<p>Loading...</p>);
  //   } else if (!riddle) {
  //     setCard(<p style={{ color: "red" }}>Error loading riddles</p>);
  //   } else {
  //     setCard(
  //       <>
  //         <p>{riddle.name}</p>
  //         <p>{riddle.taskDescription}</p>
  //         <button onClick={enser}>enser</button>
  //         <button className="back">back to menu</button>
  //       </>
  //     );
  //   }
  // }, [riddle, loading]);


  return (
    <div style={{ color: "red" }}>
      game
      <p>in progress</p>
      {card}
    </div>
  );
}

// function enser() {
  // return <></>;
// }
// {r.id, r.name, r.taskDescription, r.correctAnswer}
