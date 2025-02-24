import React from 'react';
import Link from '../components/Link';
import { ThemeProvider, useTheme } from '../components/ThemeProvider';



export default {
    title: 'Components/Link',
    component: Link,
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
        <Link {...args} />
    </ThemeProvider>
);

export const Default = Template.bind({});
Default.args = {
    children: 'Link',
    disabled: false,
};

export const Hover = Template.bind({});
Hover.args = {
    children: 'Link',
    hover: true,
};

export const Pressed = Template.bind({});
Pressed.args = {
    children: 'Link',
    pressed: true,
};

