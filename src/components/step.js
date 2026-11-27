
import React from "react";

const Step = ({
    currentStep,
    formData,
    handleChange,
    nextStep,
    prevStep,
    handleSubmit
}) => {

    return (
        <div className="form-container">

            {/* STEP 1 */}
            {currentStep === 1 && (
                <div>
                    <h2>Step 1: Personal Information</h2>

                    <input
                        type="text"
                        id="first_name"
                        placeholder="Enter First Name"
                        value={formData.first_name}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        id="last_name"
                        placeholder="Enter Last Name"
                        value={formData.last_name}
                        onChange={handleChange}
                    />
                </div>
            )}

            {/* STEP 2 */}
            {currentStep === 2 && (
                <div>
                    <h2>Step 2: Car Information</h2>

                    <input
                        type="text"
                        id="model"
                        placeholder="Enter Car Model"
                        value={formData.model}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        id="car_price"
                        placeholder="Enter Car Price"
                        value={formData.car_price}
                        onChange={handleChange}
                    />
                </div>
            )}

            {/* STEP 3 */}
            {currentStep === 3 && (
                <div>
                    <h2>Step 3: Payment Information</h2>

                    <input
                        type="text"
                        id="card_info"
                        placeholder="Enter Card Information"
                        value={formData.card_info}
                        onChange={handleChange}
                    />

                    <input
                        type="date"
                        id="expiry_date"
                        value={formData.expiry_date}
                        onChange={handleChange}
                    />
                </div>
            )}

            {/* NAVIGATION BUTTONS */}

            <div className="buttons">

                {currentStep > 1 && (
                    <button type="button" onClick={prevStep}>
                        Previous
                    </button>
                )}

                {currentStep < 3 && (
                    <button type="button" onClick={nextStep}>
                        Next
                    </button>
                )}

                {currentStep === 3 && (
                    <button type="button" onClick={handleSubmit}>
                        Submit
                    </button>
                )}

            </div>

        </div>
    );
};

export default Step;
