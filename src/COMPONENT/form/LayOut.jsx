import { useState } from "react"
import { MultiForm } from "./MultiForm"
import { PersonalForm } from "./PersonalForm"
import { CourseForm } from "./CourseForm"
import { BankForm } from "./BankForm"
import { FamilyForm } from "./FamilyForm"
import { Details } from "./Details"
import { useSelector } from "react-redux"

export const LayOut = () => {
    const currentUser = useSelector(state => state.user.current)
    const [PersonalDetails, setPersonalDetails] = useState({ tz: currentUser?.tz, firstName: currentUser?.firstName, lastName: currentUser?.lastName })
    const [familyDetails, setFamilyDetails] = useState({})
    const [courseDetails, setCourseDetails] = useState({})
    const [bankDetails, setBankDetails] = useState({})
    return <>
        <MultiForm>
            <PersonalForm PersonalDetails={PersonalDetails} setPersonalDetails={setPersonalDetails}></PersonalForm>
            <FamilyForm familyDetails={familyDetails} setFamilyDetails={setFamilyDetails}></FamilyForm>
            <CourseForm courseDetails={courseDetails} setCourseDetails={setCourseDetails}></CourseForm>
            <BankForm bankDetails={bankDetails} setBankDetails={setBankDetails}></BankForm>
            <Details></Details>
        </MultiForm>
    </>
}