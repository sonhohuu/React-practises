import { useEffect, useState } from "react";

export default function Home({ bootcamp }) {

  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [clickedTimes, setClickedTimes] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // const clickGame = () => {
  //   setClickedTimes((prev) => {
  //     const newCount = prev + 1;

  //     if (newCount % 15 === 0) {
  //       alert("FizzBuzz");
  //     } else if (newCount % 5 === 0) {
  //       alert("Buzz");
  //     } else if (newCount % 3 === 0) {
  //       alert("Fizz");
  //     }

  //     return newCount;
  //   });
  // };

  // fizzbuzz effect
  useEffect(() => {
    if (clickedTimes === 0) return; // tránh chạy lần đầu

    if (clickedTimes % 15 === 0) {
      alert("FizzBuzz");
    } else if (clickedTimes % 5 === 0) {
      alert("Buzz");
    } else if (clickedTimes % 3 === 0) {
      alert("Fizz");
    }
  }, [clickedTimes]);

  const clickGame = () => {
    setClickedTimes((prev) => prev + 1);
  };


  return (
    <div className="home">
      <h2>Welcome to {bootcamp}. Is is {time}</h2>
      <button onClick={clickGame}>Click Me!</button>
      <p>Clicked {clickedTimes} times</p>
    </div>
  );
}