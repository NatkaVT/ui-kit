import React from "react";
import Inputs  from "../components/Inputs";

export default {
    title: "Components/Inputs",
    component: Inputs,
};

const Template = (args) => <Inputs {...args} />;

export const Default = Template.bind({});

export const Filled = Template.bind({});
Filled.args = {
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
