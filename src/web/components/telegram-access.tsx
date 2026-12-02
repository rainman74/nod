import { useState } from 'react';
import type { ChannelSetupSummary } from '../../shared/contracts.ts';
import { Button, Field, Input, Notice } from './ui';

export function TelegramAccess({
  setup,
  busy,
  error,
  onSave,
}: {
  setup?: ChannelSetupSummary;
  busy: boolean;
  error: string;
  onSave(body: { access: { groupIds: string; userIds: string; botUsernames: string } }): void;
}) {
  const [groupIds, setGroupIds] = useState((setup?.groupIds ?? []).join(', '));
  const [userIds, setUserIds] = useState((setup?.userIds ?? []).join(', '));
  const [botUsernames, setBotUsernames] = useState((setup?.botUsernames ?? []).join(', '));

  return (
    <div className="telegram-access">
      <h3>Groups</h3>
      <p>
        These settings apply to groups only. Private chats stay with the owner, and only addressed
        messages reach Nod.
      </p>
      <Field label="Allowed group ids">
        <Input
          value={groupIds}
          placeholder="-1001234567890, -1009876543210"
          disabled={busy}
          onChange={(event) => setGroupIds(event.target.value)}
        />
      </Field>
      <Field label="Allowed senders in those groups">
        <Input
          value={userIds}
          placeholder="* or 123456789, 987654321"
          disabled={busy}
          onChange={(event) => setUserIds(event.target.value)}
        />
      </Field>
      <p>
        Use <code>*</code> for every member of the allowed groups, or dedicated user ids separated
        by commas.
      </p>
      <Field label="Bot names for mentions">
        <Input
          value={botUsernames}
          placeholder="@your_bot, yourbot"
          disabled={busy}
          onChange={(event) => setBotUsernames(event.target.value)}
        />
      </Field>
      <p>
        Bot names can be written with or without <code>@</code>, separated by commas.
      </p>
      {error && <Notice>{error}</Notice>}
      <Button
        type="button"
        disabled={busy}
        onClick={() => onSave({ access: { groupIds, userIds, botUsernames } })}
      >
        {busy ? 'Saving…' : 'Save group access'}
      </Button>
    </div>
  );
}
