import React from "react";
import SelectMenu from "../components/SelectMenu";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';


export default {
    title: "Components/SelectMenu",
    component: SelectMenu,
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
        <SelectMenu {...args} />
    </ThemeProvider>
);

export const Default = Template.bind({});
Default.args = {
    onChange: (hour) => console.log("Selected hour:", hour),
    value: "12:30 pm",
};
