import { useDispatch } from "react-redux"
import { setFamily } from "../../REDUX/RequestSlice"
import '../../STYLE/form.css';

export const FamilyForm = ({ familyDetails, setFamilyDetails }) => {
    const dispatch = useDispatch()
    // פונקציה המעדכנת את מערך פרטי המשפחה ב-Redux כאשר יש שינוי בפרטי המשפחה
    const handleChange = () => {
        dispatch(setFamily(familyDetails))
    }
    return <>

        <div className="form-page">
            <div className="form-container">
                <h1 className="form-title">פרטי משפחה</h1>
                <label className="form-label">הכנס שם אב:</label>
                <input className="form-input" placeholder="הכנס שם אב" onChange={(e) => setFamilyDetails({ ...familyDetails, fatherName: e.target.value })} onBlur={handleChange} value={familyDetails?.fatherName} ></input>
                <label className="form-label">הכנס שם אם:</label>
                <input className="form-input" placeholder="הכנס שם אם:" onChange={(e) => setFamilyDetails({ ...familyDetails, motherName: e.target.value })} onBlur={handleChange} value={familyDetails?.motherName} ></input>
                <label className="form-label">הכנס כמות הילדים:</label>
                <input className="form-input" type="number" placeholder="הכנס כמות ילדים:" onChange={(e) => setFamilyDetails({ ...familyDetails, countChildren: e.target.value })} onBlur={handleChange} value={familyDetails?.countChildren} ></input>
                <label className="form-label">הכנס כמות אחים מעל גיל 19:</label>
                <input className="form-input" type="number" placeholder="הכנס כמות אחים מעל גיל 19:" onChange={(e) => setFamilyDetails({ ...familyDetails, countOver_19: e.target.value })} onBlur={handleChange} value={familyDetails?.countOver_19} ></input>
            </div>
        </div>
    </>
}