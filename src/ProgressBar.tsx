import { useEffect, useState } from "react";

const ProgressBar = ({ initialProgress }) => {
  const [progress, setProgress] = useState(initialProgress);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 50);
    return () => clearTimeout(timer);
  }, [progress]);

  const updateProgress = (change) => {
    setProgress((prev) => {
      return Math.max(0, Math.min(100, prev + change));
    });
  };

  let color = "red";

  if (progress >= 80) {
    color = "green";
  } else if (progress >= 40) {
    color = "orange";
  }

  return (
    <>
      <p>{progress}%</p>
      <div
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        style={{
          width: "300px",
          maxWidth: "100%",
          height: "24px",
          border: "1px solid",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <div
          id="testBgColor"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            // width: `${animatedProgress}%`,
            transform: `translateX(${animatedProgress - 100}%)`,
            backgroundColor: `${color}`,
            color: "white",
            transition: "0.3s ease-in",
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "16px",
        }}
      >
        <button onClick={() => updateProgress(-10)}>-10%</button>
        <button onClick={() => updateProgress(10)}>+10%</button>
      </div>
    </>
  );
};

export default ProgressBar;
