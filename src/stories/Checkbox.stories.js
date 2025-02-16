import React from "react";
import Checkbox from "../components/Checkbox";

export default {
    title: "Components/Checkbox",
    component: Checkbox,
};

export const CheckboxWithoutLabel = () => {
    const [checked, setChecked] = React.useState(false);

    const handleChange = (e) => {
        setChecked(e.target.checked);
    }

    return <Checkbox checked={checked} onChange={handleChange} />;
};

export const CheckboxWithLabel = () => {
    const [checked, setChecked] = React.useState(false);

    const handleChange = (e) => {
        setChecked(e.target.checked);
    }
    
    return <Checkbox label="Text" checked={checked} onChange={handleChange} />;
};

