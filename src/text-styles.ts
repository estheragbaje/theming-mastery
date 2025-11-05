import { defineTextStyles } from '@chakra-ui/react';

export const textStyles = defineTextStyles({
  body: {
    description: 'Default body text for paragraphs',
    value: {
      fontFamily: 'body',
      fontWeight: 'normal',
      fontSize: 'md',
      lineHeight: 'normal',
      letterSpacing: 'normal',
    },
  },
  heading: {
    description: 'Primary heading style',
    value: {
      fontFamily: 'heading',
      fontWeight: 'bold',
      fontSize: '3xl',
      lineHeight: 'tight',
      letterSpacing: 'tight',
    },
  },
  subheading: {
    description: 'Secondary heading style',
    value: {
      fontFamily: 'heading',
      fontWeight: 'semibold',
      fontSize: 'lg',
      lineHeight: 'normal',
      letterSpacing: 'normal',
    },
  },

  caption: {
    description: 'Small text for captions and notes',
    value: {
      fontFamily: 'body',
      fontWeight: 'normal',
      fontSize: 'sm',
      lineHeight: 'normal',
      letterSpacing: 'wide',
      textTransform: 'uppercase',
    },
  },
});
