import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCurrent } from "../REDUX/UsersSlice";
import '../STYLE/login_regist.css'
import Swal from 'sweetalert2'

export const Login = () => {
    const [loginDetails, setLoginDetails] = useState({})
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [errors, setErrors] = useState({})
    //מחפש במערך המישתמשים מישתמש שהת.ז והסיסמה שלו שווה לת.ז והסיסמה שהוזנה בטופס הכניסה
    const userL = useSelector(state => state.user.Userlist.find(userL => userL.tz === loginDetails.tz && userL.passWord === loginDetails.passWord))
    //בודק שהטופס מלא וכן שהוא תקין
    const isFormValid =
        loginDetails.tz &&
        loginDetails.passWord &&
        !errors.tz &&
        !errors.passWord;

    const login = () => {
        //אם userL מלא - כלומר המשתמש שמנסה להכנס קיים כבר במערך המשתמשים
       
          if (!isFormValid) {
                   Swal.fire({
                       title: "שגיאת הרשמה",
                       text: "אנא ודא שכל השדות מלאים ותקינים",
                       icon: "warning",
                       confirmButtonText: "הבנתי"
                   });
                   return;
               }
           
        if (userL) {
            //מעדכן את המשתמש הנוכחי בו
            dispatch(setCurrent(userL))
            Swal.fire({
                title: ' ברוך בואך',
                icon: 'success',
                confirmButtonText: 'הבנתי'
            });
            //מנתב לדף הבית
            navigate('/Home');
        }
        //אם לא קיים
        else {
            //מציג פרופס שלא קיים
            Swal.fire({
                title: 'אינך רשום במערכת  ',
                text: '  עליך להרשם',
                icon: 'error',
                confirmButtonText: 'הבנתי'
            });
            //ומנתב לדף הרשמה
            navigate('/Regist');
        }
    }
    //בדיקת תקינות ת.ז
    const checkTz = (value) => {
        setLoginDetails({ ...loginDetails, tz: value }); // עדכון תמיד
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
    //בדיקת תקינות סיסמה
    const checkPassWord = (value) => {
        setLoginDetails({ ...loginDetails, passWord: value }); // עדכון תמיד
        if (value.length < 6) {
            setErrors({ ...errors, passWord: 'סיסמה קצרה מדי' });
        }
        else {
            setErrors({ ...errors, passWord: '' });
        }
    }

    return <>
        <div className="login_regist-page">
            <div className="login_regist-container">
                <h1 className="form-title">login</h1>
                <label className="form-label">הכנס ת.ז:</label>
                <input className="form-input" placeholder="הכנס ת.ז" onChange={(e) => checkTz(e.target.value)}></input>
                <p style={{ color: 'red' }}>{errors.tz}</p>
                <label className="form-label">הכנס סיסמה:</label>
                <input className="form-input" placeholder="הכנס סיסמה" onChange={(e) => checkPassWord(e.target.value)}></input>
                <p style={{ color: 'red' }}>{errors.passWord}</p>
                <button className="form-btn" onClick={login} > sign in </button>
            </div>
        </div>
    </>
}
