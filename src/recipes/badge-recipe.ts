import { defineRecipe } from '@chakra-ui/react';

export const badgeRecipe = defineRecipe({
  variants: {
    variant: {
      gradient: {
        borderRadius: 'full',
        color: 'white',
        bgGradient: 'to-r',
        gradientFrom: 'green.500',
        gradientTo: 'purple.700',
      },
    },
    size: {
      '2xl': {
        textStyle: 'sm',
        px: '3',
        minH: '8',
      },
    },
  },
});
