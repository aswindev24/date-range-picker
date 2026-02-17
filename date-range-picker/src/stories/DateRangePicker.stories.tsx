import type { Meta, StoryObj } from '@storybook/react';
import { DateRangePicker } from '../components/DateRangePicker';

const meta: Meta<typeof DateRangePicker> = {
    title: 'Components/DateRangePicker',
    component: DateRangePicker,
    parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof DateRangePicker>;

export const Default: Story = {};
export const KeyboardOnly: Story = {};
export const Mobile: Story = {
    parameters: { viewport: { defaultViewport: 'mobile1' } }
};