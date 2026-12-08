import { useState } from "react";
function ToggleButton() {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    setIsToggled(!isToggled);
  };

  return (
    <div>
      <label>The Button is {isToggled ? "ON" : "OFF"}</label> <br />
      <button onClick={handleToggle}>
        Turn
        {isToggled ? " ON" : " OFF"}
      </button>
    </div>
  );
}

export default ToggleButton;
