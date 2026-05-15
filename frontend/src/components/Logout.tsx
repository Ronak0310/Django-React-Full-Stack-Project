import "../styles/Logout.css"
import { useNavigate} from "react-router-dom";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";


type prop = {
    method: string;
}

function Logout({method}:prop){
    const navigate = useNavigate();
    const name = method === "logout" ? "Logout" : "Submit";

    const handleLogout = () =>{
        localStorage.removeItem(ACCESS_TOKEN);
        localStorage.removeItem(REFRESH_TOKEN);
        navigate("/login");
    };

 
    return <div className="Logout-container">
            <button className="Logout" type="button" onClick={handleLogout}>
                {name}
            </button>
        </div> 

}

export default Logout
