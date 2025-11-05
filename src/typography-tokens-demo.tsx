import { Box, Heading, Text, VStack } from '@chakra-ui/react';

export default function TypographyTokensDemo() {
  return (
    <VStack gap='4'>
      <Box layerStyle='card'>
        <Text fontSize='md' fontWeight='medium'>
          This uses Inter font, 16px size, medium weight
        </Text>

        <Heading fontSize='2xl' fontWeight='bold'>
          This uses Roboto Mono, 24px, bold
        </Heading>
      </Box>

      <Box layerStyle='cardElevated'>
        <Heading fontSize={{ base: 'lg', md: '2xl' }}>
          Responsive heading: 18px on mobile, 24px on desktop
        </Heading>

        <Text
          fontSize={{ base: 'sm', md: 'md' }}
          lineHeight={{ base: 'tight', md: 'normal' }}
        >
          Responsive body text
        </Text>
      </Box>
    </VStack>
  );
}
