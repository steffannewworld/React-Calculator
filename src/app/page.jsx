'use client'
import {useState} from "react"
import "./globals.css";
import ButtonsContainer from "./components/buttoncontainer/ButtonContainer";
import Button from "./components/button/button";
import Screen from "./components/screen/screen"

function App() {
  const [output, setOutput] = useState(0)
  const [items, setItems] = useState([]); 

 const handleButtonClick = (title) => {

     if (title === "⌫") {
      const updatedItems = items.slice(0, -1);
      setItems(updatedItems);
      setOutput(updatedItems.length ? updatedItems.join("") : "0");

      return;
    }

    if (title === "x²") {
      let result = 1
      const number = Number(items.join(""));
      result = number * number;

      setOutput(result);
      return;
    }

if (title === "%") {
  const number = Number(items.join(""));
  const result = number / 100;

  setOutput(result);
  return;
}

if (title === "1/x") {
  const number = Number(items.join(""));
  const result = 1 / (number);
  setOutput(result);
  return;
}


    if (title === "=") {
       let  result
      try {

         if(items.includes("√" )){
              console.log("solving square root of a number:",items)

          const index = items.indexOf("√")
          if(index !== -1){
            const itemsCopy = [...items]
           itemsCopy.splice(index,1)
           
            let result =  Math.sqrt(+Number(itemsCopy.join('')))
           
              setOutput(result)
              setItems([])
              return 
              
          }
        
            
         }
          
       const  problem = items
          .map((item) => {
            if(item === "×") {
              item =  "*" 
            }else if(item === "÷" ){
              item = "/" 
            }
           
            return item
          })
          .join("");

       
         result = eval(problem); 
        setOutput(result);
      } catch(err){
        console.log("Error:", err)
        setOutput("Error");
        setItems([]);
      }

      return;
    }
 
    
    if (title === "C") {
      setOutput("0");
      setItems([]);
      return;
    }

  
      const currentCalc = [...items, title];
      setItems(currentCalc);
      setOutput(currentCalc.join(""));

  };
  
  return (
    <div className="calculator">
      <div className="display">
        <div className="history" id="history"></div>
       <Screen output={output}/>
      </div>
       <ButtonsContainer>
          <Button title="%" getTitle={handleButtonClick}/>
          <Button title="CE" getTitle={handleButtonClick}/>
          <Button title="C" getTitle={handleButtonClick}/>
          <Button title="⌫" getTitle={handleButtonClick}/>
          <Button title="1/x" getTitle={handleButtonClick}/>
          <Button title="x²" getTitle={handleButtonClick}/>
          <Button title="√" getTitle={handleButtonClick}/>
          <Button title="÷" getTitle={handleButtonClick}/>
          <Button title="7" getTitle={handleButtonClick}/>
          <Button title="8" getTitle={handleButtonClick}/>
          <Button title="9" getTitle={handleButtonClick}/>
          <Button title="×" getTitle={handleButtonClick}/>
          <Button title="4" getTitle={handleButtonClick}/>
          <Button title="5" getTitle={handleButtonClick}/>
          <Button title="6" getTitle={handleButtonClick}/>
          <Button title="−" getTitle={handleButtonClick}/>
          <Button title="1" getTitle={handleButtonClick}/>
          <Button title="2" getTitle={handleButtonClick}/>
          <Button title="3" getTitle={handleButtonClick}/>
          <Button title="+" getTitle={handleButtonClick}/>
          <Button title="+/-" getTitle={handleButtonClick}/>
          <Button title="0" getTitle={handleButtonClick}/>
          <Button title="." getTitle={handleButtonClick}/>
          <Button title="=" getTitle={handleButtonClick}/>
</ButtonsContainer>

    </div>
  );
}

export default App;
