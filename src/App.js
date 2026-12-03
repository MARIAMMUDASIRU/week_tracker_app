function App() {
  const time = new Date();
  const day = time.toLocaleString("en-us", { weekday: "long" });
  const morning = time.getHours() >= 6 && time.getHours() <= 12;
  const afternoon = time.getHours() >= 13 && time.getHours() <= 17;
  const evening = time.getHours() >= 18 && time.getHours() <= 20;
  const bedTime = time.getHours() >= 21 || time.getHours() <= 2;
  let dayMessage;

  if (day.toLowerCase() === "monday") {
    dayMessage = `Happy ${day}`;
  } else if (day.toLowerCase() === "tuesday") {
    dayMessage = `${day}, four days to go`;
  } else if (day.toLowerCase() === "wednesday") {
    dayMessage = `${day}, half way there`;
  } else if (day.toLowerCase() === "thursday") {
    dayMessage = `${day}, start planning the weekend`;
  } else if (day.toLowerCase() === "friday") {
    dayMessage = "Woo - hoo, the weekend is coming!";
  } else {
    dayMessage = "Stay calm and keep having fun";
  }

  return (
    <div className="App">
      <h1>{dayMessage}</h1>

      {morning ? <h2>Have you had breakfast yet?</h2> : ""}

      {afternoon ? <h2>Have you had lunch yet?</h2> : ""}

      {evening ? <h2>Have you had dinner yet?</h2> : ""}

      {bedTime ? <h2>Don't stay up too late</h2> : ""}
    </div>
  );
}

export default App;
