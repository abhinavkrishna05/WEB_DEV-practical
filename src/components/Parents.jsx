import React from "react";
import { MyContext } from "../context/MyContext";
import Child from "./Child";

function Parent() {
  return (
    <MyContext.Provider value={"Hello from Context"}>
      <Child />
    </MyContext.Provider>
  );
}

export default Parent;