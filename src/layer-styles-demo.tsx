import { Box, Heading, Text, VStack } from '@chakra-ui/react';

export default function LayerStylesDemo() {
  return (
    <VStack gap='4'>
      <Box layerStyle='card'>
        <Heading size='md'>Product Card</Heading>
        <Text>This box gets all the card styling!</Text>
      </Box>

      <Box layerStyle='cardElevated'>
        <Heading size='md'>Product Card</Heading>
        <Text>This box gets all the card styling!</Text>
      </Box>

      <Box layerStyle='card'>
        <Text>Elevated card styling</Text>
      </Box>

      <Box layerStyle='cardElevated'>
        <Text>Elevated card styling</Text>
      </Box>
    </VStack>
  );
}
