import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Button } from '../Button';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    hoverable: { control: 'boolean' },
    outlined: { control: 'boolean' },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} style={{ width: '360px' }}>
      <Card.Header>
        <Card.Title>Visual Artifact Design</Card.Title>
        <Card.Description>Learn principles of layouts</Card.Description>
      </Card.Header>
      <Card.Body>
        Card components aggregate related metadata elements in structured grids. They can contain bodies, headers, and bottom buttons.
      </Card.Body>
      <Card.Footer>
        <Button variant="primary" size="sm">Get Started</Button>
        <Button variant="ghost" size="sm">Cancel</Button>
      </Card.Footer>
    </Card>
  ),
  args: {
    hoverable: true,
    outlined: true,
  },
};
