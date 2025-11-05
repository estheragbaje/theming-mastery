import { defineSlotRecipe } from '@chakra-ui/react';
import { tabsAnatomy } from '@chakra-ui/react/anatomy';

export const tabsRecipe = defineSlotRecipe({
  slots: tabsAnatomy.keys(),
  variants: {
    variant: {
      solid: {
        trigger: {
          color: 'fg.muted',
          borderRadius: 'var(--tabs-trigger-radius)',
          _selected: {
            bg: 'colorPalette.solid',
            color: 'colorPalette.contrast',
          },
        },
      },
    },
    size: {
      '2xl': {
        root: {
          '--tabs-height': 'sizes.12',
          '--ta bs-content-padding': 'spacing.5',
        },
        trigger: {
          py: '2.5',
          px: '5',
          textStyle: 'md',
        },
      },
    },
  },
});
