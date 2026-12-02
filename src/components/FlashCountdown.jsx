import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

function formatCountdown(totalSec) {
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${h} : ${m} : ${s}`;
}

export default function FlashCountdown({
  initialSeconds = 5 * 3600 + 42 * 60 + 18,
}) {
  const { t } = useLanguage();
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="flash-countdown"
      aria-label={t("Sisa waktu promo", "优惠剩余时间", "Offer ends in")}
    >
      <span className="flash-countdown__label">
        {t("Berakhir dalam", "距结束还剩", "Ends in")}
      </span>
      <strong className="flash-countdown__timer">
        {formatCountdown(secondsLeft)}
      </strong>
    </div>
  );
}
