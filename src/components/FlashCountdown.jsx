import { useEffect, useState } from "react";

function formatCountdown(totalSec) {
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${h} : ${m} : ${s}`;
}

export default function FlashCountdown({ initialSeconds = 5 * 3600 + 42 * 60 + 18 }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flash-countdown" aria-label="Sisa waktu promo">
      <span className="flash-countdown__label">Berakhir dalam</span>
      <strong className="flash-countdown__timer">
        {formatCountdown(secondsLeft)}
      </strong>
    </div>
  );
}
