
import { Nav } from "./Nav"
import { Login } from "../COMPONENT/Login"
import { SendRequest } from "../COMPONENT/SendRequest"
import { ViewRequests } from "../COMPONENT/ViewRequests"
import { ViewStatus } from "../COMPONENT/ViewStatus"
import { NotFound } from "../COMPONENT/NotFound"
import { BrowserRouter, Routes, Route } from "react-router"
import { Home } from "../COMPONENT/Home"
import { Regist } from "../COMPONENT/Regist"
import { ShowRequestDetails } from "../COMPONENT/ShowRequestDetails"

export const Routing = () => {
    return <>
        <BrowserRouter>
            <Nav></Nav>
            <Routes>
                <Route path="home" element={<Home></Home>}></Route>
                <Route path="login" element={<Login></Login>}></Route>
                <Route path="sendRequest" element={<SendRequest></SendRequest>}></Route>
                <Route path="viewRequests" element={<ViewRequests></ViewRequests>}></Route>
                <Route path="viewStatus" element={<ViewStatus></ViewStatus>}></Route>
                <Route path="regist" element={<Regist></Regist>}></Route>
                <Route path="showRequestDetails" element={<ShowRequestDetails></ShowRequestDetails>}></Route>
                <Route path="" element={<Home></Home>}></Route>
                <Route path="*" element={<NotFound></NotFound>}></Route>
            </Routes>
        </BrowserRouter>
    </>
}