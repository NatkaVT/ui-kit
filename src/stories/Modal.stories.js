import React from "react";
import Modal from "../components/Modal";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';


export default {
    title: "Components/Modal",
    component: Modal,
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
        <Modal {...args} />
    </ThemeProvider>
);

export const Default = Template.bind({});
Default.args = {
    isOpen: true,
    onClose: () => console.log("Modal closed"),
    title: "Title",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
};
