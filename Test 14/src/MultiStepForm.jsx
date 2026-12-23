import { useReducer } from "react";

const initialState = {
  currentStep: 1,
  formData: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  },
};

const reducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.payload.name]: action.payload.value,
        },
      };

    case "NEXT_STEP":
      return {
        ...state,
        currentStep: state.currentStep + 1,
      };

    case "PREV_STEP":
      return {
        ...state,
        currentStep: state.currentStep - 1,
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
};

const MultiStepForm = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      payload: {
        name: e.target.name,
        value: e.target.value,
      },
    });
  };

  const handleConfirm = () => {
    alert("Form Submitted Successfully!");
    dispatch({ type: "RESET_FORM" });
  };

  return (
    <div>
      <h1>Multi-Step Form</h1>

      <h3>Step {state.currentStep} of 3</h3>

      {state.currentStep === 1 && (
        <div>
          <h2>Profile</h2>

          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={state.formData.firstName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={state.formData.lastName}
            onChange={handleChange}
          />

          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>

          <button onClick={() => dispatch({ type: "RESET_FORM" })}>
            Cancel
          </button>
        </div>
      )}

      {state.currentStep === 2 && (
        <div>
          <h2>Contact</h2>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={state.formData.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={state.formData.phone}
            onChange={handleChange}
          />

          <button onClick={() => dispatch({ type: "PREV_STEP" })}>
            Back
          </button>

          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>

          <button onClick={() => dispatch({ type: "RESET_FORM" })}>
            Cancel
          </button>
        </div>
      )}

      {state.currentStep === 3 && (
        <div>
          <h2>Review Your Information</h2>

          <p>First Name: {state.formData.firstName}</p>
          <p>Last Name: {state.formData.lastName}</p>
          <p>Email: {state.formData.email}</p>
          <p>Phone: {state.formData.phone}</p>

          <button onClick={() => dispatch({ type: "PREV_STEP" })}>
            Edit / Back
          </button>

          <button onClick={handleConfirm}>
            Confirm
          </button>

          <button onClick={() => dispatch({ type: "RESET_FORM" })}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default MultiStepForm;