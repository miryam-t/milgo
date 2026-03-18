import { useDispatch } from "react-redux"
import { setPerssonal } from "../../REDUX/RequestSlice"
import { useSelector } from "react-redux"
import '../../STYLE/form.css'
import { useEffect } from "react"

export const PersonalForm = ({ PersonalDetails, setPersonalDetails }) => {
  let dispatch = useDispatch()

  // פונקציה המעדכנת את מערך הפרטים האישיים ב-Redux כאשר יש שינוי בפרטי האישיים
  const handleChange = () => {
    dispatch(setPerssonal(PersonalDetails))
  }

  const currentUser = useSelector(state => state.user.current)
  //פונקציה המעדכנת את מערך הפרטים האישיים ב-Redux בעת טעינה
  useEffect(() => {
    dispatch(setPerssonal(PersonalDetails));
  }, [PersonalDetails, dispatch]);

  return <>
    <div className="form-page">
      <div className="form-container">
        <h1 className="form-title">פרטים אישיים</h1>
        <label className="form-label">הכנס ת.ז:</label>
        <input className="form-input" placeholder="הכנס ת.ז" onChange={(e) => setPersonalDetails({ ...PersonalDetails, tz: e.target.value })} value={currentUser?.tz}></input>
        <label className="form-label">הכנס שם פרטי:</label>
        <input className="form-input" placeholder="הכנס שם פרטי" onChange={(e) => setPersonalDetails({ ...PersonalDetails, firstName: e.target.value })} value={currentUser?.firstName}></input>
        <label className="form-label">הכנס שם משפחה:</label>
        <input className="form-input" placeholder="הכנס שם משפחה" onChange={(e) => setPersonalDetails({ ...PersonalDetails, lastName: e.target.value })} value={currentUser?.lastName}></input>
        <label className="form-label">הכנס תאריך לידה :</label>
        <input className="form-input" type="date" placeholder="הכנס  תאריך לידה" onChange={(e) => setPersonalDetails({ ...PersonalDetails, dateOfBirth: e.target.value })} onBlur={handleChange} value={PersonalDetails?.dateOfBirth}></input>
        <label className="form-label">הכנס כתובת :</label>
        <input className="form-input"  placeholder="הכנס  כתובת" onChange={(e) => setPersonalDetails({ ...PersonalDetails, address: e.target.value })} onBlur={handleChange} value={PersonalDetails?.address}></input>
        <label className="form-label">הכנס מספר טלפון:</label>
        <input className="form-input" type="number" placeholder="הכנס  מספר טלאפון" onChange={(e) => setPersonalDetails({ ...PersonalDetails, phone: e.target.value })} onBlur={handleChange} value={PersonalDetails?.phone}></input>
      </div>
    </div>
  </>
}
