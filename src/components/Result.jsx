import React from "react";

const Result = ({ efternamn, alder, hobby }) => {
  return (
    <>
      <p>
        <strong >Efternamn: </strong>
        {efternamn}
      </p>
      <p style={{ backgroundColor: alder < 30 ? "green" : "red" }}>
        <strong >Ålder: </strong>
        {alder}
      </p>
      <p>
        <strong>Hobby: </strong>
        {hobby}
      </p>
    </>
  );
};

export default Result;
