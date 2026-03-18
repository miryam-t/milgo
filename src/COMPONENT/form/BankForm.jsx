
import { useDispatch } from "react-redux"
import { setBank } from "../../REDUX/RequestSlice"
import '../../STYLE/form.css'

export const BankForm = ({ bankDetails, setBankDetails }) => {
    const dispatch = useDispatch()
    // פונקציה המעדכנת את מערך הפרטים של הבנק ב-Redux כאשר יש שינוי בפרטי הבנק
    const handleChange = () => {
        dispatch(setBank(bankDetails))
    }
    return <>
        <div className="form-page">
            <div className="form-container">
                <h1 className="form-title">פרטי בנק</h1>
                <label className="form-label">הכנס שם בעל הח-ן:</label>
                <input className="form-input" placeholder="הכנס שם בעל הח-ן" onChange={(e) => setBankDetails({ ...bankDetails, accountHolderName: e.target.value })} onBlur={handleChange} value={bankDetails?.accountHolderName}></input>
                <label className="form-label">הכנס ת.ז של בעל הח-ן:</label>
                <input className="form-input" placeholder="הכנס ת.ז של בעל הח-ן" onChange={(e) => setBankDetails({ ...bankDetails, accountHolderTz: e.target.value })} onBlur={handleChange} value={bankDetails?.accountHolderTz}></input>
                <label className="form-label">הכנס שם בנק:</label>
                <input className="form-input" placeholder="הכנס שם בעל הח-ן" onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })} onBlur={handleChange} value={bankDetails?.bankName}></input>
                <label className="form-label">הכנס מספר סניף:</label>
                <input className="form-input" type="number" placeholder="הכנס מספר סניף " onChange={(e) => setBankDetails({ ...bankDetails, branchNumber: e.target.value })} onBlur={handleChange} value={bankDetails?.branchNumber}></input>
                <label className="form-label">הכנס מספר ח-ן:</label>
                <input className="form-input" placeholder="הכנס מספר הח-ן" onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })} onBlur={handleChange} value={bankDetails?.accountNumber}></input>
            </div>
        </div>
    </>
}