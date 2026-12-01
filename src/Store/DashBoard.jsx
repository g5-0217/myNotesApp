import { useAuthStore } from "./useAuthStore";
import { IoMdLogOut} from "react-icons/io";
export function DashBoard(){
    const logout = useAuthStore((state)=> state.logout);
    return (
        <div className="hf bgr p3" >
            <div className="fx jsb">
                <h2> &#9812;</h2>
                <h3> DashBoard</h3>
                <button className="btn4 fss fyc bg51" onClick={logout}>
                    <IoMdLogOut/>
                </button>
            </div>
        </div>
    );
}