import type { Meta, StoryObj } from '@storybook/react-vite';
import { AuthFlowType, B2BOAuthProviders } from '@stytch/core/public';
import React from 'react';
import { expect } from 'storybook/test';

import { OAuthB2BButton } from './OAuthB2BButton';

const meta = {
  component: OAuthB2BButton,
  args: {
    providerType: B2BOAuthProviders.Google,
  },
  parameters: {
    stytch: {
      b2b: {
        initialState: {
          flowState: {
            type: AuthFlowType.Discovery,
          },
        },
      },
    },
  },
} satisfies Meta<typeof OAuthB2BButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllProviders = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {Object.values(B2BOAuthProviders).map((providerType) => (
        <OAuthB2BButton key={providerType} {...args} providerType={providerType} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Continue with Google')).toBeInTheDocument();
    await expect(await canvas.findByText('Continue with Microsoft')).toBeInTheDocument();
    await expect(await canvas.findByText('Continue with HubSpot')).toBeInTheDocument();
    await expect(await canvas.findByText('Continue with Slack')).toBeInTheDocument();
    await expect(await canvas.findByText('Continue with GitHub')).toBeInTheDocument();
    await expect(await canvas.findByText('Continue with Claude')).toBeInTheDocument();
  },
} satisfies Story;
