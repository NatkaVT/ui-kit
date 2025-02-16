import React, {useState} from "react";
import Toast from "../components/Toast";

export default {
    title: 'Components/Toast',
    component: Toast,
}

const Template = (args) => {
    const [isVisible, setIsVisible] = useState(true);

    const handleClose = () => {
        setIsVisible(false);
    };

    return (
        <div>
            <Toast {...args} isVisible={isVisible} onClose={handleClose}/>
        </div>
    );
};
export const Default = Template.bind({});
Default.args = {
    message: 'Event deleted',
}