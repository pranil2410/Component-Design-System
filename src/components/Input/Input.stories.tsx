import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    success: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'name@example.com',
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    placeholder: '••••••••',
    error: 'Password must be at least 8 characters long',
  },
};

export const Success: Story = {
  args: {
    label: 'Username',
    placeholder: 'dev_engineer',
    success: true,
    helperText: 'Username is available!',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Locked Field',
    placeholder: 'Cannot edit this value',
    disabled: true,
  },
};
