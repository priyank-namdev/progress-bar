import { useEffect, useState } from "react";

import ProgressBar from "./components/ProgressBar";
import "./App.css";

function App() {
  // States
  const [inputValue, setInputValue] = useState<string>("1");
  const [currentDurationValue, setCurrentDurationValue] = useState(0);
  const [maxDuartion, setMaxDuration] = useState(1);

  // Contexts

  // Functions
  const handleInputChange = (event: any) => {
    console.log("Event---->", typeof event.target.value);
    console.log("Event---->", event.target.value);
    if (event.target.value > 0) {
      setInputValue(event.target.value);
    }
  };

  const handleFormSubmit = (event: any) => {
    event.preventDefault();
    console.log("Event---->", event);
    const formInput = document.getElementById("maxDurationInput")?.value;
    console.log("Event---->", formInput);
    setMaxDuration(formInput);
    setCurrentDurationValue(0);
  };

  // Hooks
  useEffect(() => {
    if (maxDuartion > 1 && currentDurationValue <= maxDuartion) {
      const interval = setInterval(() => {
        console.log("INtervalStarted");
        setCurrentDurationValue((prev) => prev + 1);
      }, 1000);
      return () => {
        clearInterval(interval);
      };
    } else {
      console.log("currentDurationValue====>", currentDurationValue);
    }
  }, [maxDuartion, currentDurationValue]);

  return (
    <>
      <div className="main-container">
        <div>
          <form className="input-form" onSubmit={handleFormSubmit}>
            <div>
              <input
                className="duration-input"
                id="maxDurationInput"
                type="number"
                value={inputValue}
                name="maxDurationInput"
                onChange={handleInputChange}
              />
            </div>
            <div>
              <button className="" type="submit">
                Start
              </button>
            </div>
          </form>
        </div>
        <div className="">
          <ProgressBar
            customClass="custom-progress-bar"
            value={currentDurationValue}
            maxDuration={Number(maxDuartion)}
          />
        </div>
      </div>
    </>
  );
}

export default App;
