import style from "./ButtonContainer.module.css";

const ButttonContainer = ({ onClickButton }) => {
  const buttonName = [
    "c",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  return (
    <div className={style.buttonContainer}>
      {buttonName.map((buttonName) => (
        <button
          key={buttonName}
          className={style.button}
          onClick={() => {
            onClickButton(buttonName);
          }}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};

export default ButttonContainer;
