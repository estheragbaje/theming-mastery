import { Tabs } from '@chakra-ui/react';

export function CustomTabs() {
  return (
    <Tabs.Root defaultValue='general' variant='solid' size='2xl'>
      <Tabs.List>
        <Tabs.Trigger value='general'>General</Tabs.Trigger>
        <Tabs.Trigger value='team'>Team</Tabs.Trigger>
        <Tabs.Trigger value='plan'>Plan</Tabs.Trigger>
        <Tabs.Trigger value='billing'>Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value='general'>Content General</Tabs.Content>
      <Tabs.Content value='team'>Content Team</Tabs.Content>
      <Tabs.Content value='plan'>Content Plan</Tabs.Content>
      <Tabs.Content value='billing'>Content Billing</Tabs.Content>
    </Tabs.Root>
  );
}
