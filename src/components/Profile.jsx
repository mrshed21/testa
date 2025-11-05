import { useState } from "react";
import ButtonComponent from "./ButtonComponent";

const Profile = ({data, green}) => {

    const [show, setShow] = useState(false);

    //valfri de-structuring
   

    return(
    <li className={green.toLowerCase() === data.fornamn.toLowerCase()   ? "profile green-background" : "profile"}>

       <ButtonComponent setShow={setShow} show={show} data={data} />
        </li>)
}

export default Profile