import { type FC } from "react";

type ProgressBarProps = {
  customClass?: string;
  maxDuration: number;
  value: number;
};

export const ProgressBar: FC<ProgressBarProps> = ({
  customClass = "",
  maxDuration = 0,
  value = 0,
}) => {
  const percentage = maxDuration >= value ? (value / maxDuration) * 100 : 0;
  return (
    <div className="progress-div">
      <label htmlFor="progress-bar">{percentage.toFixed(0)}%</label>
      <progress
        id="progress-bar"
        className={customClass}
        max={maxDuration}
        value={value}
      />
    </div>
  );
};

export default ProgressBar;
