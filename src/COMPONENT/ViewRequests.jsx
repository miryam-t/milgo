import { selectNotAllowed } from '../REDUX/RequestSlice'
import { useSelector } from 'react-redux'
import { useNavigate } from "react-router-dom";
import '../STYLE/viewRequests.css'

export const ViewRequests = () => {
    const requestsNotAllowed = useSelector(selectNotAllowed)
    const navigate = useNavigate();
    const details = (tzD) => {
        navigate("/ShowRequestDetails", { state: { tzD } });
    }
    return <>
        {/* מחזיר טבלה של הבקשות */}
        <div className="viewRequests-page">

            <h1>viewRequests</h1>
            <div>
                <table border="1">
                    <thead>
                        <tr>
                            <th>מספר בקשה</th>
                            <th>ת.ז</th>
                            <th>שם פרטי</th>
                            <th>שם משפחה</th>
                            <th>מגמה</th>
                            <th>סטטוס</th>
                            <th>פרטים נוספים</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requestsNotAllowed.map((request, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{request.requestDetails.tz}</td>
                                <td>{request.requestDetails.firstName}</td>
                                <td>{request.requestDetails.lastName}</td>
                                <td>{request.requestDetails.trend}</td>
                                <td>{request.status}</td>
                                <td><button onClick={() => details(request.requestDetails.tz)}>פרטים נוספים...</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

    </>
}