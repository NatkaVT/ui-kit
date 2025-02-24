import React from "react";
import DatePickerEl from "../components/DatePicker";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';


export default {
    title: "Components/DatePicker",
    component: DatePickerEl,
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
        <DatePickerEl {...args} />
    </ThemeProvider>
);


export const Default = Template.bind({});
Default.args = {
    initialDate: new Date(),
    onDateChange: (date) => console.log("Selected date:", date),
};
