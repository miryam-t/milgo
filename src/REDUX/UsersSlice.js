
import { createSlice } from '@reduxjs/toolkit'
// אוביקט המכיל את כל המשתנים
const initialState = {
    // מערך משתמשים
    Userlist: [
        { tz: "329428726", firstName: "manager", lastName: "", passWord: "413657" },
        { tz: "021672472", firstName: "מירי", lastName: "טננבוים", passWord: "123456" },
        { tz: "212629687", firstName: "יהודית", lastName: "אריאלי", passWord: "789456" },
    ]
    // המשתמש האחרון שנכנס למערכת
    , current: {},
}
const userSlice = createSlice({
    name: 'user',
    initialState,
    // פונקציות המערכת
    reducers: {
        // פעולת הספת משתמש למערך המשתמשים
        add: (state, action) => {
            let index = state.Userlist.some(x => x.tz === action.payload.tz)
            if (!index) {
                state.Userlist.push(action.payload)
            }
        },
        // פעולת הצבת המשתמש האחרון שנכנס למערכת(לCURRENT)
        setCurrent: (state, action) => {
            state.current = action.payload
        }
    }
})
export const { add, setCurrent } = userSlice.actions
export default userSlice.reducer
