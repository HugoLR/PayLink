import type { Meta, StoryObj } from '@storybook/react';
import { userEvent, within } from '@storybook/test';
import { fn } from '@storybook/test';
import CreateLinkModal from './create-link-modal';

const meta = {
	title: 'Components/CreateLinkModal',
	component: CreateLinkModal,
	tags: ['autodocs'],
	args: {
		open: true,
		onClose: fn(),
	},
} satisfies Meta<typeof CreateLinkModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultOpen: Story = {
	name: 'Default — idle form',
};

export const LoadingState: Story = {
	name: 'Loading — mutation in flight',
	beforeEach() {
		const original = window.fetch;
		window.fetch = () => new Promise<Response>(() => {});
		return () => {
			window.fetch = original;
		};
	},
	play: async () => {
		// MUI Dialog renders via Portal into document.body, not canvasElement
		const body = within(document.body);
		await userEvent.type(body.getByLabelText('Concepto'), 'Consultoría mensual');
		await userEvent.type(body.getByLabelText('Monto (MXN)'), '1500');
		await userEvent.click(body.getByRole('button', { name: 'Crear liga' }));
	},
};
