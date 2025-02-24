import React, {useState} from "react";
import Toast from "../components/Toast";
import { ThemeProvider, useTheme } from '../components/ThemeProvider';


export default {
    title: 'Components/Toast',
    component: Toast,
};

const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useTheme();
    return <button onClick={toggleTheme}>{theme === 'light' ? 'Dark' : 'Light'}</button>;
};

const Template = (args) => {
    const [isVisible, setIsVisible] = useState(true);

    const handleClose = () => {
        setIsVisible(false);
    };

    return (
        <ThemeProvider>
            <div style={{paddingBottom: 20}}>
                <ThemeSwitcher />
            </div>
            <Toast {...args} isVisible={isVisible} onClose={handleClose}/>
        </ThemeProvider>
    );
};
export const Default = Template.bind({});
Default.args = {
    message: 'Event deleted',
}