import style from "./displayBox.module.css";

const DisplayBox = ({ calVal }) => {
  return (
    <input className={style.displayBox} type="text" value={calVal} readOnly />
  );
};

export default DisplayBox;
