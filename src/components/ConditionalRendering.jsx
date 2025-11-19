import React from "react";

const ConditionalRendering = ({age}) => {
  function sayHello(){
    return <p>Hello There!</p>
  }
  function SayGoodBye(){
    return <p>Good Bye and What about your life</p>
  }
  function isAdult(age){
    if(age>=18){
      return <p>Yes its adult</p>
    }else{
      return <p>Is Not Adult</p>
    }
  }

  return (
    <div>
    <h3>{sayHello()}</h3>
    <h3>{SayGoodBye()}</h3>
    <h3>stataus:{isAdult(age)}</h3>
    </div>
  );

}
export default ConditionalRendering;
