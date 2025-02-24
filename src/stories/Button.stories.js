import React from "react";
import Button from '../components/Button';
import { ThemeProvider, useTheme } from '../components/ThemeProvider';

export default {
    component: Button,
    title: 'Components/Button',
    argTypes: {
        onClick: { action: 'clicked' },
        variant: {
            control: {
                type: 'select',
                options: ['primary', 'primaryWithIcon', 'secondary', 'secondaryWithIcon'],
            },
        },
    },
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
        <Button {...args} />
    </ThemeProvider>
);

export const Primary = Template.bind({});
Primary.args = {
    children: 'Button',
    variant: 'primary',
    icon: null,
    disabled: false,
    hover: true,
    pressed: false,
};

export const PrimaryWithIcon = Template.bind({});
PrimaryWithIcon.args = {
    children: 'Button',
    variant: 'primaryWithIcon',
    icon: 'play',
    disabled: false,
    hover: true,
    pressed: false,
};

export const Secondary = Template.bind({});
Secondary.args = {
    children: 'Button',
    variant: 'secondary',
    icon: null,
    disabled: false,
    hover: true,
    pressed: false,
};

export const SecondaryWithIcon = Template.bind({});
SecondaryWithIcon.args = {
    children: 'Button',
    variant: 'secondaryWithIcon',
    icon: 'play', 
    disabled: false,
    hover: true,
    pressed: false,
};
