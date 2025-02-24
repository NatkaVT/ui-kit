import React from "react";
import DropdownMenu from "../components/Dropdown";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';


export default {
    title: 'Components/Dropdown Menu',
    component: DropdownMenu,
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
        <DropdownMenu {...args} />
    </ThemeProvider>
);


export const Default = Template.bind({});
Default.args = {
    options: ['Week', 'Day'],
    defaultOption: 'Week',
    hoverOption: false,
};

