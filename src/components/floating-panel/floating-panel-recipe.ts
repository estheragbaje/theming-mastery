import { defineSlotRecipe } from '@chakra-ui/react';
import { floatingPanelAnatomy } from '@ark-ui/react/floating-panel';

export const floatingPanelRecipe = defineSlotRecipe({
  slots: floatingPanelAnatomy.keys(),
  base: {
    positioner: {
      zIndex: 'overlay',
    },
    content: {
      bg: 'bg.panel',
      borderRadius: 'lg',
      borderWidth: '1px',
      width: 'full',
      boxShadow: 'md',
    },
    control: {
      display: 'flex',
      alignItems: 'center',
      gap: '1',
    },
    header: {
      paddingBlock: '2',
      paddingInline: '4',
      bg: 'bg.subtle',
      borderBottomWidth: '1px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderTopRadius: 'lg',
    },
    title: {
      fontWeight: 'medium',
    },
    resizeTrigger: {
      '&[data-axis="n"], &[data-axis="s"]': {
        height: '6px',
        maxWidth: '90%',
      },
      '&[data-axis="e"], &[data-axis="w"]': {
        width: '6px',
        maxHeight: '90%',
      },
      '&[data-axis="ne"], &[data-axis="nw"], &[data-axis="se"], &[data-axis="sw"]':
        {
          width: '10px',
          height: '10px',
        },
    },
    body: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4',
      padding: '4',
    },
  },
});
