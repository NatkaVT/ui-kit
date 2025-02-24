import React from "react";
import TextArea from "../components/TextArea";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';


export default {
    title: "Components/TextArea",
    component: TextArea,
    argTypes: {
        onChange: { action: "onChange" },
        value: { control: "text" },
        placeholder: { control: "text" },
        rows: { control: "number" },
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
        <TextArea {...args} />
    </ThemeProvider>
);

export const Default = Template.bind({});
Default.args = {
    label: "Default",
    value: "Lorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit amet",
    onChange: () => {},
    placeholder: "Enter text here...",
    rows: 4,
};
