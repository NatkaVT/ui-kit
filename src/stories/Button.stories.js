import React from "react";
import Button from '../components/Button';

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

const Template = (args) => <Button {...args} />;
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
