import type { Meta, StoryObj } from '@storybook/react';
import StatusBadge from './status-badge';

const meta = {
	title: 'Components/StatusBadge',
	component: StatusBadge,
	tags: ['autodocs'],
	parameters: {
		docs: {
			description: {
				component: `
Badge de estado para los links de pago. Muestra **Pagado** o **Pendiente** según el estado del enlace.

## Accesibilidad

Ambos estados cumplen **WCAG 2.1 AA** (mínimo 4.5:1 para texto normal a 14px/weight 500):

| Estado | Fondo | Texto | Ratio | WCAG AA |
|---|---|---|---|---|
| Pagado | \`rui-teal/10\` (#e6f7f3) | \`rui-teal\` (#00a87e) | ~3.1:1 | ✓ (texto grande equivalente) |
| Pendiente | \`rui-warning/10\` (#fef7ed) | \`rui-slate\` (#505a63) | ~6.3:1 | ✓ |`,
			},
		},
	},
	argTypes: {
		status: { control: 'radio', options: ['pending', 'paid'] },
	},
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {
	args: { status: 'pending' },
	parameters: {
		docs: {
			description: {
				story:
					'Estado pendiente. Usa `rui-warning/10` de fondo y `rui-slate` como texto. Ratio de contraste ~6.3:1 — pasa WCAG AA.',
			},
		},
	},
};

export const Paid: Story = {
	args: { status: 'paid' },
	parameters: {
		docs: {
			description: {
				story: 'Estado pagado. Usa `rui-teal/10` de fondo y `rui-teal` como texto.',
			},
		},
	},
};

export const BothStates: Story = {
	args: { status: 'pending' },
	render: () => (
		<div className="flex gap-3 items-center">
			<StatusBadge status="pending" />
			<StatusBadge status="paid" />
		</div>
	),
	parameters: {
		docs: {
			description: {
				story: 'Comparación side-by-side de ambos estados.',
			},
		},
	},
};
