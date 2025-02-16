import React from "react";
import DropdownMenu from "../components/Dropdown";

export default {
    title: 'Components/Dropdown Menu',
    component: DropdownMenu,
};

const Template = (args) => <DropdownMenu {...args} />

export const Default = Template.bind({});
Default.args = {
    options: ['Week', 'Day'],
    defaultOption: 'Week',
};

