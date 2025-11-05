import React from "react";
import Result from "./Result";

const ButtonComponent = ({ setShow, show, data }) => {
  let { fornamn, efternamn, alder, hobby } = data;
  return (
    <div>
      <button
        onClick={() => {
          setShow(!show);
        }}
      >
        {show === true ? "Show less" : "Show more"}
      </button>
      <p>
        <strong>Förnamn: </strong>
        {fornamn}
      </p>
      {show && <Result efternamn={efternamn} alder={alder} hobby={hobby} />}
    </div>
  );
};

export default ButtonComponent;
