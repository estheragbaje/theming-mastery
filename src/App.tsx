import { Box, Center } from '@chakra-ui/react';
import { OptimizedFloatingPanel } from './components/floating-panel/optimized-floating-panel';

function App() {
  return (
    <Box p='4'>
      <Center minH='100vh' maxW='3xl' mx='auto'>
        <OptimizedFloatingPanel />
      </Center>
    </Box>
  );
}

export default App;
