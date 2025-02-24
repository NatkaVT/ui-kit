import React from "react";
import Checkbox from "../components/Checkbox";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';

export default {
    title: "Components/Checkbox",
    component: Checkbox,
};

const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useTheme();
    return <button onClick={toggleTheme}>{theme === 'light' ? 'Dark' : 'Light'}</button>;
};

const Template = (args) => (
    <ThemeProvider>
        <div style={{paddingBottom: 20}}>
            <ThemeSwitcher />
        </div>
        <Checkbox {...args} />
    </ThemeProvider>
);

export const CheckboxWithoutLabel = () => {
    const [checked, setChecked] = React.useState(false);

    const handleChange = (e) => {
        setChecked(e.target.checked);
    };

    return Template({ checked, onChange: handleChange });

};

export const CheckboxWithLabel = () => {
    const [checked, setChecked] = React.useState(false);

    const handleChange = (e) => {
        setChecked(e.target.checked);
    };

    return Template({ label: "Text", checked, onChange: handleChange });

};
