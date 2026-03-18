import { useState } from "react"
import { useDispatch } from "react-redux"
import { add } from "../REDUX/UsersSlice"
import { setCurrent } from "../REDUX/UsersSlice"
import Swal from 'sweetalert2'
import { useNavigate } from "react-router-dom";
import '../STYLE/login_regist.css'


export const Regist = () => {
    const [registDetails, setRegistDetails] = useState({})
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [errors, setErrors] = useState({})
    //בודק שהטופס מלא וכן שהוא תקין
    const isFormValid =
        registDetails.tz &&
        registDetails.firstName &&
        registDetails.lastName &&
        registDetails.passWord &&
        !errors.tz &&
        !errors.firstName &&
        !errors.lastName &&
        !errors.passWord;

    //פונקצית הרשמה
    const regist = () => {
   if (!isFormValid) {
            Swal.fire({
                title: "שגיאת הרשמה",
                text: "אנא ודא שכל השדות מלאים ותקינים",
                icon: "warning",
                confirmButtonText: "הבנתי"
            });
            return;
        }
    
else{
        Swal.fire({
            title: 'נרשמת בהצלחה',
            text: 'שמחים על הצטרפותך',
            icon: 'success',
            confirmButtonText: 'הבנתי'
        });
        //מוסיף אותו למערך המשתמשים עי הפעלת הפונקצית add
        dispatch(add(registDetails))
        //מעדכן את המשתמש הנוכחי בו
        dispatch(setCurrent(registDetails))
        navigate('/Home');
    }
}
    //בדיקת תקינות ת.ז
    const checkTz = (value) => {
        setRegistDetails({ ...registDetails, tz: value });
        if (value.length < 9 || value.length > 9 || isNaN(value)) {
            setErrors({ ...errors, tz: 'ת.ז חייבת להכיל 9 ספרות' });
        }
        else {
            // בדיקה מתמטית תקינה של ת.ז
            let sum = 0;
            for (let i = 0; i < 9; i++) {
                let incNum = Number(value[i]) * ((i % 2) + 1);
                sum += (incNum > 9) ? incNum - 9 : incNum;
            }
            if (sum % 10 !== 0) {
                setErrors({ ...errors, tz: 'ת.ז לא חוקית' });
            }
            else {
                setErrors({ ...errors, tz: '' });
            }
        }
    }
    //בדיקת תקינות הסיסמה
    const checkPassWord = (value) => {
        setRegistDetails({ ...registDetails, passWord: value }); // עדכון תמיד
        if (value.length < 6) {
            setErrors({ ...errors, passWord: 'סיסמה קצרה מדי' });
        }
        else {
            setErrors({ ...errors, passWord: '' });
        }
    }
    //בדיקת תקינות שם פרטי
    const checkFirstName = (value) => {
        setRegistDetails({ ...registDetails, firstName: value }); // עדכון תמיד
        if (!/^[A-Za-zא-ת]{2,}$/.test(value)) { // בדיקה: רק אותיות, לפחות 2 תווים
            setErrors({ ...errors, firstName: 'שם פרטי חייב להכיל לפחות 2 אותיות וללא מספרים' });
        } else {
            setErrors({ ...errors, firstName: '' });
        }
    }
    //בדיקת תקינות שם משפחה
    const checkLastName = (value) => {
        setRegistDetails({ ...registDetails, lastName: value }); // עדכון תמיד
        if (!/^[A-Za-zא-ת]{2,}$/.test(value)) { // בדיקה: רק אותיות, לפחות 2 תווים
            setErrors({ ...errors, lastName: 'שם משפחה חייב להכיל לפחות 2 אותיות וללא מספרים' });
        } else {
            setErrors({ ...errors, lastName: '' });
        }
    }

    return <>
        <div className="login_regist-page">
            <div className="login_regist-container">
                <h1 className="form-title">regist</h1>
                <label className="form-label">הכנס שם ת.ז:</label>
                <input className="form-input" placeholder="הכנס ת.ז" onChange={(e) => checkTz(e.target.value)}></input>
                <p style={{ color: 'red' }}>{errors.tz}</p>
                <label className="form-label">הכנס שם פרטי:</label>
                <input className="form-input" placeholder="הכנס שם פרטי" onChange={(e) => checkFirstName(e.target.value)}></input>
                <p style={{ color: 'red' }}>{errors.firstName}</p>
                <label className="form-label">הכנס שם משפחה:</label>
                <input className="form-input" placeholder="הכנס שם משפחה" onChange={(e) => checkLastName(e.target.value)}></input>
                <p style={{ color: 'red' }}>{errors.lastName}</p>
                <label className="form-label">הכנס סיסמה:</label>
                <input className="form-input" placeholder="הכנס סיסמה" onChange={(e) => checkPassWord(e.target.value)} ></input>
                <p style={{ color: 'red' }}>{errors.passWord}</p>
                <button className="form-btn" onClick={regist}> sign up </button>
            </div>
        </div>
    </>
}