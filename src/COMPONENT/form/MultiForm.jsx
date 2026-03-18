
import React, { useState } from "react"
import '../../STYLE/multiForm.css';

export const MultiForm = (props) => {
    // מערך ילדים
    let children = React.Children.toArray(props.children)
    // כמות ילדים
    let steps = React.Children.count(props.children)
    // משתנה שיכיל את מספר השלב הנוכחי
    const [currentStep, setCurrentStep] = useState(0)
    // פונצקית הבא - מקדמת את השלב באחד
    const next = () => {
        if (currentStep < steps - 1)
            setCurrentStep(currentStep + 1)
    }
    // פונצקית חזור - מחזירה את השלב באחד
    const prev = () => {
        if (currentStep > 0)
            setCurrentStep(currentStep - 1)
    }
    return <>
        <div className="multiForm-page">
            <div className="form">
                {/* טעינת כמות השלבים */}
                {children.map((x, i) => <button className="steps" onClick={() => setCurrentStep(i)}>{i + 1}</button>)}
                <div className="multiForm">
                    {/* טעינת הילד הנוכחי לפי מספר השלב */}
                    {children[currentStep]}
                    {/* כפתורי הבא וחזור */}
                    <div className="buttons">
                        <button className="b" onClick={prev}>prev</button>
                        <button className="b" onClick={next}>next</button>
                    </div>
                </div>
            </div>
        </div>




    </>
}