import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    // מערך בקשות
    requestList: [],
    count: 0,
    // הבקשה האחרונה שנכנסה למערכת
    current: {
        perssonal: {},
        family: {},
        course: {},
        bank: {}
    }
}
const requestSlice = createSlice({
    name: 'request',
    initialState,
    // פונקציות המערכת
    reducers: {
        // פעולת הוספת בקשה למערכת
        add: (state, action) => {
            const newRequest = { id: state.count, status: "waiting", requestDetails: action.payload }
            state.requestList = [...state.requestList, newRequest]
            state.count = state.count + 1
           
        },

        // פונקצית אישור בקשה
        allow: (state, action) => {
            let allowIndex = state.requestList.findIndex(request => request.id === action.payload)
            if (allowIndex !== -1)
                state.requestList[allowIndex] = { ...state.requestList[allowIndex], status: "allow" }
        },
        // פונקצית סרוב בקשה
        reject: (state, action) => {

            let rejectIndex = state.requestList.findIndex(request => request.id === action.payload)
            if (rejectIndex !== -1) {
                state.requestList[rejectIndex] = { ...state.requestList[rejectIndex], status: "reject" }
            }
        },
        // פעולת הצבת הבקשה האחרונה שנכנסה למערכת(לCURRENT)
        setCurrent: (state) => {
            state.current = {
                perssonal: {},
                family: {},
                course: {},
                bank: {}
            }
        },
        //פעולה המעדכנת פרטים אישיים
        setPerssonal: (state, action) => {
            state.current.perssonal = action.payload
        },
        //פעולה המעדכנת פרטי משפחה
        setFamily: (state, action) => {
            state.current.family = action.payload
        },
        //פעולה המעדכנת פרטי קורס
        setCourse: (state, action) => {
            state.current.course = action.payload
        },
        //פעולה המעדכנת פרטי בנק
        setBank: (state, action) => {
            state.current.bank = action.payload
        }
    }
}
)
export const { add, allow, reject, setPerssonal, setFamily, setCourse, setBank, setCurrent } = requestSlice.actions
// פונקציה השולפת את כל הטפסים הלא מאושרים
export const selectNotAllowed = state => state.request.requestList.filter(x => x.status !== "allow")
export default requestSlice.reducer
