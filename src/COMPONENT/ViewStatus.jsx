import { useSelector } from "react-redux"
import '../STYLE/viewStatus.css'

export const ViewStatus = () => {
    const currentU = useSelector(state => state.user.current?.tz)
    const requests = useSelector(state => state.request.requestList)
    let index = requests.findIndex(r => r.requestDetails.tz === currentU)
    return <>
        <div className="viewStatus-page">
            <h1>viewStatus</h1>
            {/* בודק אם הבקשה בהמתנה ואם כן מציג הודאה בהתאם */}
            {requests && requests[index]?.status === "waiting" && (
                <div className="status-box status-waiting">
                    ⏳ הבקשה ממתינה לאישור
                </div>
            )}
            {/* בודק אם הבקשה אושרה ואם כן מציג הודאה בהתאם */}

            {requests && requests[index]?.status === "allow" && (
                <div className="status-box status-allow">
                    ✔️ הבקשה אושרה
                </div>
            )}
            {/* בודק אם הבקשה נדחתה ואם כן מציג הודאה בהתאם */}

            {requests && requests[index]?.status === "reject" && (
                <div className="status-box status-reject">
                    ❌ הבקשה נדחתה
                </div>
            )}
        </div>
    </>
}