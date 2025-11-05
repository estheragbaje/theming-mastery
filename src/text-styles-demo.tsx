import { Box, Stack, Text } from '@chakra-ui/react';

export default function TextStylesDemo() {
  return (
    <Box layerStyle='cardElevated'>
      <Stack>
        <Box gap='5'>
          <Text textStyle='heading'>How to Build Amazing UIs</Text>

          <Text textStyle='caption'>Published on January 15, 2024</Text>

          <Text textStyle='body'>
            In this article, we'll explore the amazing world of design systems
            and learn how text styles make our code cleaner and more
            maintainable.
          </Text>
        </Box>
        <Box>
          <Text textStyle='subheading'>Getting Started</Text>

          <Text textStyle='body'>First, let's understand the basics...</Text>
        </Box>
      </Stack>
    </Box>
  );
}
