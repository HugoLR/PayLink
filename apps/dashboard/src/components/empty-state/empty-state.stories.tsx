import type { Meta, StoryObj } from '@storybook/react';
import EmptyState from './empty-state';

const meta = {
	title: 'Components/EmptyState',
	component: EmptyState,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
