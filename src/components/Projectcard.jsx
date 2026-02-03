import {App} from "../App"


function Projectcard(props){
    return (
   <article>
    <h1>
        {props.name}
    </h1>
    <p>
        {props.designation}
    </p>
   </article>
    )

}
export default Projectcard
