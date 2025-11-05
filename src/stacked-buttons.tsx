import { Button, VStack } from '@chakra-ui/react';

export default function StackedButtons() {
  return (
    <VStack gap='4'>
      <Button
        minW='300px'
        bg='brand.500'
        color='white'
        px='2'
        py='3'
        _hover={{ bg: 'brand.600' }}
      >
        Primary Button
      </Button>

      <Button
        minW='300px'
        variant='outline'
        borderColor='brand.300'
        color='brand.600'
        px='2'
        py='3'
        _hover={{
          bg: 'brand.50',
          borderColor: 'brand.500',
        }}
      >
        Secondary Button
      </Button>
    </VStack>
  );
}
