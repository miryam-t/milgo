import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux"
import { allow, reject } from "../REDUX/RequestSlice";
import '../STYLE/showRequestDetails.css'

export const ShowRequestDetails = () => {
    const location = useLocation();
    const tz_D = location.state.tzD;
    //מציב במשתנה detailsR את פרטי הבקשה ממערך הבקשות  שהTZ שלו שווה לtz_D
    const detailsR = useSelector(state => state.request.requestList.find(r => r.requestDetails.tz === tz_D));
    let dispatch = useDispatch()
    //פונקציה המאשרת את הבקשה
    const allowRequest = () => {
        dispatch(allow(detailsR.id))
        window.history.back()
    }
    //פונקציה הדוחה את פרטי הבקשה
    const rejectRequest = () => {
        dispatch(reject(detailsR.id))
        window.history.back()
    }

    return <>
        <div className="show-page">
            <div className="show-details">
                {/* הצגת פרטים אישיים */}
                <h2 className="section-title">פרטים אישיים</h2>
                <p className="user-info">סטטוס הבקשה: {detailsR.status}</p>
                <p className="user-info">ת.ז: {detailsR.requestDetails.tz}</p>
                <p className="user-info">שם פרטי: {detailsR.requestDetails.firstName}</p>
                <p className="user-info">שם משפחה: {detailsR.requestDetails.lastName}</p>
                <p className="user-info">תאריך לידה:{detailsR.requestDetails.dateOfBirth}</p>
                <p className="user-info">כתובת: {detailsR.requestDetails.address}</p>
                <p className="user-info">מספר טלפון: {detailsR.requestDetails.phone}</p>
                {/* הצגת פרטי משפחה */}
                <h2 className="section-title">פרטי משפחה</h2>
                <p className="user-info">שם האב: {detailsR.requestDetails.fatherName}</p>
                <p className="user-info">שם האם: {detailsR.requestDetails.motherName}</p>
                <p className="user-info">כמות הילדים: {detailsR.requestDetails.countChildren}</p>
                <p className="user-info">כמות אחים מעל גיל 19: {detailsR.requestDetails.countOver_19}</p>
                {/* הצגת פרטי לימוד */}
                <h2 className="section-title">פרטי לימוד</h2>
                <p className="user-info">מגמה: {detailsR.requestDetails.trend}</p>
                <p className="user-info">שכר שנתי: {detailsR.requestDetails.salaryPerYear}</p>
                <p className="user-info">שנת לימוד: {detailsR.requestDetails.yearOfStudy}</p>
                {/* הצגת פרטי בנק */}
                <h2 className="section-title">פרטי בנק</h2>
                <p className="user-info">שם בעל החשבון: {detailsR.requestDetails.accountHolderName}</p>
                <p className="user-info">ת.ז בעל החשבון: {detailsR.requestDetails.accountHolderTz}</p>
                <p className="user-info">שם הבנק: {detailsR.requestDetails.bankName}</p>
                <p className="user-info">מספר סניף: {detailsR.requestDetails.branchNumber}</p>
                <p className="user-info">מספר חשבון: {detailsR.requestDetails.accountNumber}</p>
                <div className="buttons-container">
                    <button className="btn cancel-btn" onClick={() => window.history.back()}>חזור</button>
                    <button className="btn approve-btn" onClick={allowRequest}>אישור</button>
                    <button className="btn approve-btn" onClick={rejectRequest}>דחייה</button>
                </div>
            </div>
        </div>
    </>
}