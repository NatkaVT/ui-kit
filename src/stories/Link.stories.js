import React from 'react';
import Link from '../components/Link';


export default {
    title: 'Components/Link',
    component: Link,
};

const Template = (args) => <Link {...args} />;

export const Default = Template.bind({});
Default.args = {
    children: 'Link',
    disabled: false,
};

export const Hover = Template.bind({});
Hover.args = {
    children: 'Link',
    hover: true,
};

export const Pressed = Template.bind({});
Pressed.args = {
    children: 'Link',
    pressed: true,
};

