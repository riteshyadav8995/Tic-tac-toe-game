import Card from "../Components/Card/Card.jsx";
import './Grid.css';
import { useState } from "react";
 function Grid({numberofCards}){
    const [board,setBoard]=useState(Array(numberofCards).fill(""));
    return(
        <div className="grid">
         {board.map((ele,idx)=><Card key={idx}></Card>)}
        </div>
    )
 }
 export default Grid;