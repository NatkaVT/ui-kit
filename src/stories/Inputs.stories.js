import React from "react";
import Inputs  from "../components/Inputs";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';

export default {
    title: "Components/Inputs",
    component: Inputs,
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
        <Inputs {...args} />
    </ThemeProvider>
);

export const Default = Template.bind({});

export const Filled = Template.bind({});
Filled.args = {
    name: 'QuantumSphinx23',
    password: '********',
};

export const Active = Template.bind({});
Active.args = {
    name: 'QuantumSphinx23',
    password: '********',
    active: true,
};


export const Error = Template.bind({});
Error.args = {
    name: 'QuantumSphinx23',
    password: '********',
    nameError: 'Error message',
    passwordError: 'Error message',
};

export const Disabled = Template.bind({});
Disabled.args = {
    name: 'QuantumSphinx23',
    password: '********',
    disabled: true,
};
