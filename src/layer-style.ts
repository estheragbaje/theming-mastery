import { defineLayerStyles } from '@chakra-ui/react';

export const layerStyles = defineLayerStyles({
  card: {
    description: 'Base card styles with semantic tokens',
    value: {
      background: 'gray.50',
      padding: 6,
      borderRadius: 'lg',
      border: '1px solid',
      borderColor: 'gray.200',
    },
  },
  cardElevated: {
    description: 'Elevated card for important content',
    value: {
      background: 'white',
      padding: 8,
      borderRadius: 'xl',
      boxShadow: 'xl',
      border: '1px solid',
      borderColor: 'gray.100',
    },
  },
});
