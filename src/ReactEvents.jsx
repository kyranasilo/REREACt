import React from "react";

function shootBasic() {
  alert("Great Shot!");
}

function shootWithArg(msg) {
  alert(msg);
}

function shootWithEvent(msg, event) {
  alert("Message: " + msg + "\nEvent type: " + event.type);
}

function Football() {
  const btn1 = <button onClick={shootBasic}>Basic Shot</button>;
  const btn2 = <button onClick={() => shootWithArg("GOAL!!!")}>Shot with Argument</button>;
  const btn3 = (
    <button onClick={(event) => shootWithEvent("GOAL + Event!", event)}>
      Shot with Event Object
    </button>
  );

  return (
    <>
      <h2>⚽ React Events Examples</h2>
      {btn1}
      {btn2}
      {btn3}
    </>
  );
}

function ReactEvents() {
  return (
    <>
      <Football />
    </>
  );
}

export default ReactEvents;
