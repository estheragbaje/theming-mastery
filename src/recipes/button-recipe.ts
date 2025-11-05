import { defineRecipe } from '@chakra-ui/react';

export const buttonRecipe = defineRecipe({
  variants: {
    variant: {
      purple: {
        bg: 'purple.500',
        color: 'white',
        _hover: { bg: 'purple.600' },
      },
    },
  },
});
