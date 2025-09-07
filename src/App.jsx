import ButtonContainer from "./components/ButtonContainer";
import DisplayBox from "./components/DisplayBox";
import style from "./App.module.css";
import { useState } from "react";

function App() {
  const [calVal, setVal] = useState("");

  const onClickButton = (buttonName) => {
    if (buttonName === "c") {
      setVal("");
    } else if (buttonName === "=") {
      const result = eval(calVal);
      setVal(result);
    } else {
      let newVal = calVal + buttonName; // + is used to concatenate the values
      setVal(newVal);
    }
  };

  return (
    <>
      <div className={style.calculator}>
        <DisplayBox calVal={calVal}></DisplayBox>
        <ButtonContainer onClickButton={onClickButton}></ButtonContainer>
      </div>
    </>
  );
}

export default App;
