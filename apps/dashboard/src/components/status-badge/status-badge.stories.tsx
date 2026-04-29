import type { Meta, StoryObj } from '@storybook/react';
import StatusBadge from './status-badge';

const meta = {
	title: 'Components/StatusBadge',
	component: StatusBadge,
	tags: ['autodocs'],
	argTypes: {
		status: { control: 'radio', options: ['pending', 'paid'] },
	},
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = { args: { status: 'pending' } };
export const Paid: Story = { args: { status: 'paid' } };
