import { useEffect, useState } from "react";


function Timer({
  initialMinutes = 120,
  onTimeUp
}) {

  const [
    remainingSeconds,
    setRemainingSeconds
  ] = useState(
    initialMinutes * 60
  );


  useEffect(() => {

    if (
      remainingSeconds <= 0
    ) {

      if (onTimeUp) {

        onTimeUp();

      }

      return;

    }


    const timer =
      setInterval(() => {

        setRemainingSeconds(
          previous =>
            previous - 1
        );

      }, 1000);


    return () =>
      clearInterval(timer);

  }, [
    remainingSeconds,
    onTimeUp
  ]);


  const minutes =
    Math.floor(
      remainingSeconds / 60
    );


  const seconds =
    remainingSeconds % 60;


  const formattedMinutes =
    String(minutes)
      .padStart(2, "0");


  const formattedSeconds =
    String(seconds)
      .padStart(2, "0");


  return (

    <div className="test-timer">

      <span className="timer-label">
        Time Remaining
      </span>


      <strong>

        {formattedMinutes}
        :
        {formattedSeconds}

      </strong>

    </div>

  );

}


export default Timer;