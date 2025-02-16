import React from "react";
import DatePickerEl from "../components/DatePicker";


export default {
    title: "Components/DatePicker",
    component: DatePickerEl,
};

const Template = (args) => <DatePickerEl {...args} />;


export const Default = Template.bind({});
Default.args = {
    initialDate: new Date(),
    onDateChange: (date) => console.log("Selected date:", date),
};
