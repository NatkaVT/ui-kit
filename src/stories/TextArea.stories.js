import React from "react";
import TextArea from "../components/TextArea";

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

const Template = (args) => <TextArea {...args} />;

export const Default = Template.bind({});
Default.args = {
    label: "Default",
    value: "Lorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit ametLorem ipsum dolor sit amet",
    onChange: () => {},
    placeholder: "Enter text here...",
    rows: 4,
};
