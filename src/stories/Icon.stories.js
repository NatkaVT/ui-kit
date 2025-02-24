import React from "react";
import Icon from '../components/Icon';
import { ThemeProvider, useTheme } from '../components/ThemeProvider';



export default {
    title: 'Components/Icon',
    component: Icon,
};

const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useTheme();
    return <button onClick={toggleTheme}>{theme === 'light' ? 'Dark' : 'Light'}</button>;
};

const Template = (args) =>(
    <ThemeProvider>
        <div style={{paddingBottom: 20}}>
            <ThemeSwitcher />
        </div>
        <Icon {...args} />
    </ThemeProvider>
);
export const Default = Template.bind({});
