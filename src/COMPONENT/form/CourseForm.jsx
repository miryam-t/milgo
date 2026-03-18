import { useDispatch } from "react-redux";
import { setCourse } from "../../REDUX/RequestSlice";
import '../../STYLE/form.css'
export const CourseForm = ({ courseDetails, setCourseDetails }) => {
    const dispatch = useDispatch()
    //    פונקציה המעדכנת את מערך פרטי הלימוד ב-Redux כאשר יש שינוי בפרטי הלימוד
    const handleChange = () => {
        console.log("courseDetails", courseDetails);
        dispatch(setCourse(courseDetails))
    }
    return <>
        <div className="form-page">
            <div className="form-container">
                <h1 className="form-title">פרטי לימוד</h1>
                <label className="form-label">הכנס מגמה:</label>
                <input className="form-input" placeholder="הכנס מגמה" onChange={(e) => setCourseDetails({ ...courseDetails, trend: e.target.value })} onBlur={handleChange} value={courseDetails?.trend}></input>
                <label className="form-label">הכנס שכר לימוד שנתי:</label>
                <input className="form-input" type="number" placeholder="הכנס שכר לימוד שנתי" onChange={(e) => setCourseDetails({ ...courseDetails, salaryPerYear: e.target.value })} onBlur={handleChange} value={courseDetails?.salaryPerYear}></input>
                <label className="form-label">הכנס שנות לימוד:</label>
                <input className="form-input" type="number" placeholder="הכנס שנות לימוד" onChange={(e) => setCourseDetails({ ...courseDetails, yearOfStudy: e.target.value })} onBlur={handleChange} value={courseDetails?.yearOfStudy}></input>
            </div>
        </div>
    </>
}