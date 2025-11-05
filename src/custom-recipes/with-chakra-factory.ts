import { chakra } from '@chakra-ui/react';

export const Headline = chakra('h2', {
  base: {
    fontWeight: 'bold',
    lineHeight: '1.3',
  },
  variants: {
    size: {
      title: {
        fontSize: '4xl',
        letterSpacing: '-0.5px',
      },
      subtitle: {
        fontSize: '2xl',
        color: 'gray.600',
      },
      section: {
        fontSize: 'lg',
        textTransform: 'uppercase',
        color: 'gray.500',
      },
    },
  },
  defaultVariants: {
    size: 'title',
  },
});
