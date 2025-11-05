import { Avatar, Badge, Box, Button, Stack, Text } from '@chakra-ui/react';

export function ProfileCard() {
  return (
    <Box
      maxW='sm'
      mx='auto'
      bg='bg'
      borderRadius='lg'
      shadow='lg'
      overflow='hidden'
      border='1px solid'
      borderColor='border.subtle'
    >
      <Box
        bg='brand.solid'
        h='20'
        display='flex'
        alignItems='flex-start'
        justifyContent='flex-end'
        p='4'
      >
        <Badge
          colorPalette='brand'
          px='3'
          py='1'
          borderRadius='full'
          fontSize='xs'
        >
          Pro Member
        </Badge>
      </Box>

      <Box p='6'>
        <Box display='flex' justifyContent='center' mb='4' mt='-12'>
          <Avatar.Root size='xl' borderWidth='4px' borderColor='bg' shadow='md'>
            <Avatar.Fallback name='Sarah Johnson' />
            <Avatar.Image src='https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' />
          </Avatar.Root>
        </Box>

        <Box textAlign='center' mb='6'>
          <Text fontSize='xl' fontWeight='bold' color='fg' mb='1'>
            Sarah Johnson
          </Text>
          <Text color='fg.muted' mb='1'>
            Senior Product Designer
          </Text>
          <Text fontSize='sm' color='fg.subtle'>
            San Francisco, CA
          </Text>
        </Box>

        <Stack direction='row' justify='space-between' mb='6'>
          <Box textAlign='center'>
            <Text fontSize='lg' fontWeight='bold' color='fg'>
              847
            </Text>
            <Text fontSize='xs' color='fg.subtle'>
              Projects
            </Text>
          </Box>
          <Box textAlign='center'>
            <Text fontSize='lg' fontWeight='bold' color='fg'>
              2.1k
            </Text>
            <Text fontSize='xs' color='fg.subtle'>
              Followers
            </Text>
          </Box>
          <Box textAlign='center'>
            <Text fontSize='lg' fontWeight='bold' color='fg'>
              486
            </Text>
            <Text fontSize='xs' color='fg.subtle'>
              Following
            </Text>
          </Box>
        </Stack>

        <Stack direction='row' gap='3'>
          <Button colorPalette='brand' size='sm' flex='1'>
            Follow
          </Button>
          <Button variant='outline' colorPalette='brand' size='sm' flex='1'>
            Message
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
