import { NavLink } from "react-router"
import { useSelector } from "react-redux"
import '../STYLE/nav.css';

export const Nav = () => {
    const current = useSelector(state => state.user.current)
    return <>
        <div className="nav-page">
            <div className="nav">
                {current && <h1> {current.firstName} {current.lastName}</h1>}
                <NavLink to="home" className="link">דף הבית</NavLink>
                <NavLink to="login" className="link">כניסה</NavLink>
                {current && current.tz === "329428726" && current.passWord === "413657" &&
                    <NavLink to="viewRequests" className="link">הצגת הבקשות</NavLink>}
                {current && current.tz !== "329428726" && current.tz && current.passWord !== "413657" && current.passWord
                    && <NavLink to="sendRequest" className="link">הגשת בקשה</NavLink>}
                {current && current.tz !== "329428726" && current.tz && current.passWord !== "413657"
                    && <NavLink to="viewStatus" className="link">צפיה בסטטוס</NavLink>}
            </div>
        </div>
    </>
}



