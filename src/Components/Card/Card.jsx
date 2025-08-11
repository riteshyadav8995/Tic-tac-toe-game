import Icon from "../Icon/Icon";
import './Card.css'
function Card({player}){
    let icon=<Icon></Icon>
    if(player=='X'){
        icon=<Icon name="cross"></Icon>
    }
    else if(icon=="O"){
        icon=<Icon name="circle"></Icon>
    }
    return(
       <div className="card">
        {icon}
       </div>
    );
}
export default Card;