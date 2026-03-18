import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"
import { add, setCurrent } from "../../REDUX/RequestSlice";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'
import '../../STYLE/details.css'

export const Details = () => {
    const currentRequest = useSelector(state => state.request.current)
    const currentUser = useSelector(state => state.user.current)
    const dispatch = useDispatch()
    const navigate = useNavigate();

    // פונקציה המתבצעת לאחר אישור הטופס
    const Approval = () => {
        Swal.fire({
            title: 'בקשתך נקלטה בהצלחה',
            text: 'הבקשה מחכה לאישור המנהל',
            icon: 'success',
            confirmButtonText: 'הבנתי'
        });
        //מוסיף את הבקשה למערך הבקשות
        dispatch(add({ ...currentRequest.perssonal, ...currentRequest.family, ...currentRequest.course, ...currentRequest.bank }))
        //מאפס את הבקשה הנוכחית
        dispatch(setCurrent())
        //מנתב לדף הבית
        navigate('/Home');

    }

    // פונקציה המתבצעת לאחר ביטול הטופס
    const Cancellation = () => {
        //מאתחל את הבקשה הנוכחית
        dispatch(setCurrent());
        //מנתב לדף הבית
        navigate('/Home');
    }
    return <>
        <div className="ditails-page">
            <div className="user-details">
                {/* הצגת פרטים אישיים */}
                <h2 className="section-title">פרטים אישיים</h2>
                <p className="user-info">ת.ז: {currentUser?.tz}</p>
                <p className="user-info">שם: {currentUser?.firstName}</p>
                <p className="user-info">שם משפחה: {currentRequest?.perssonal?.lastName}</p>
                <p className="user-info">תאריך לידה: {currentRequest?.perssonal?.dateOfBirth}</p>
                <p className="user-info">כתובת: {currentRequest?.perssonal?.address}</p>
                <p className="user-info">טלפון: {currentRequest?.perssonal?.phone}</p>

                {/* הצגת פרטי משפחה */}
                <h2 className="section-title">פרטי משפחה</h2>
                <p className="family-info">שם האב: {currentRequest?.family?.fatherName}</p>
                <p className="family-info">שם האם: {currentRequest?.family?.motherName}</p>
                <p className="family-info">כמות הילדים: {currentRequest?.family?.countChildren}</p>
                <p className="family-info">כמות אחים מעל גיל 19: {currentRequest?.family?.countOver_19}</p>

                {/* הצגת פרטי לימוד */}
                <h2 className="section-title">פרטי לימוד</h2>
                <p className="course-info">מגמה: {currentRequest?.course?.trend}</p>
                <p className="course-info">שכר שנתי: {currentRequest?.course?.salaryPerYear}</p>
                <p className="course-info">שנת לימוד: {currentRequest?.course?.yearOfStudy}</p>

                {/* הצגת פרטי בנק */}
                <h2 className="section-title">פרטי בנק</h2>
                <p className="bank-info">שם בעל הח-ן: {currentRequest?.bank?.accountHolderName}</p>
                <p className="bank-info">ת.ז בעל הח-ן: {currentRequest?.bank?.accountHolderTz}</p>
                <p className="bank-info">שם בנק: {currentRequest?.bank?.bankName}</p>
                <p className="bank-info">מספר סניף: {currentRequest?.bank?.branchNumber}</p>
                <p className="bank-info">מספר ח-ן: {currentRequest?.bank?.accountNumber}</p>
                <div className="buttons-container">
                    <button className="btn approve-btn" onClick={Approval}>אישור</button>
                    <button className="btn cancel-btn" onClick={Cancellation}>ביטול</button>
                </div>
            </div>
        </div>

    </>
}
