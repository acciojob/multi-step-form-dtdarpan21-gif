
import React, {useState} from "react";
import Step from "./step";
import "../styles/App.css";

const App = () => {
  const[currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        model: "",
        car_price: "",
        card_info: "",
        expiry_date: ""
    });

    const handleChange = (event) => {
      const {id,value} = event.target;

      setFormData({
        ...formData,
        [id]: value
      });
    };

    const nextStep = () => {
      if(currentStep < 3) {
        setCurrentStep(currentStep + 1);
      }
    };

    const prevStep = () => {
      if (currentStep > 1){
        setCurrentStep(currentStep)
      }
    };

    const handleSubmit = () => {
      console.log("Form Submitted:, formData");
      alert ("Form submitted successfully!");

    };


  return (

    <div className = "App">
      <h1>Multi-step Form</h1>
        <Step
                currentStep={currentStep}
                formData={formData}
                handleChange={handleChange}
                nextStep={nextStep}
                prevStep={prevStep}
                handleSubmit={handleSubmit}
            />
        {/* Do not remove the main div */}
    </div>
  )
}

export default App
