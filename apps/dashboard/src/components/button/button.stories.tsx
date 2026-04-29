import type { Meta, StoryObj } from '@storybook/react';
import Button from './button';

const meta = {
	title: 'Components/Button',
	component: Button,
	tags: ['autodocs'],
	argTypes: {
		variant: { control: 'radio', options: ['primary', 'secondary'] },
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { variant: 'primary', children: 'Crear liga' },
};

export const Secondary: Story = {
	args: { variant: 'secondary', children: 'Cancelar' },
};

export const Disabled: Story = {
	args: { variant: 'primary', disabled: true, children: 'Procesando…' },
};
