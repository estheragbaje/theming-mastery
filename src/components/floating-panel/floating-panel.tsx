import { FloatingPanel } from '@ark-ui/react/floating-panel';
import { Portal } from '@ark-ui/react/portal';
import { chakra } from '@chakra-ui/react';
import { ArrowDownLeft, Maximize2, Minus, XIcon } from 'lucide-react';
import { useSlotRecipe } from '@chakra-ui/react';
import { floatingPanelRecipe } from './floating-panel-recipe';

const Positioner = chakra(FloatingPanel.Positioner);
const Content = chakra(FloatingPanel.Content);
const Control = chakra(FloatingPanel.Control);
const Header = chakra(FloatingPanel.Header);
const Title = chakra(FloatingPanel.Title);
const ResizeTrigger = chakra(FloatingPanel.ResizeTrigger);
const Body = chakra(FloatingPanel.Body);

export const CustomFloatingPanel = () => {
  const recipe = useSlotRecipe({ recipe: floatingPanelRecipe });
  const styles = recipe();
  return (
    <FloatingPanel.Root>
      <FloatingPanel.Trigger>Toggle Panel</FloatingPanel.Trigger>
      <Portal>
        <Positioner css={styles.positioner}>
          <Content css={styles.content}>
            <FloatingPanel.DragTrigger>
              <Header css={styles.header}>
                <Title css={styles.title}>Floating Panel</Title>
                <Control css={styles.control}>
                  <FloatingPanel.StageTrigger stage='minimized'>
                    <Minus />
                  </FloatingPanel.StageTrigger>
                  <FloatingPanel.StageTrigger stage='maximized'>
                    <Maximize2 />
                  </FloatingPanel.StageTrigger>
                  <FloatingPanel.StageTrigger stage='default'>
                    <ArrowDownLeft />
                  </FloatingPanel.StageTrigger>
                  <FloatingPanel.CloseTrigger>
                    <XIcon />
                  </FloatingPanel.CloseTrigger>
                </Control>
              </Header>
            </FloatingPanel.DragTrigger>
            <Body css={styles.body}>
              <p>Some content</p>
            </Body>

            <ResizeTrigger css={styles.trigger} axis='n' />
            <ResizeTrigger css={styles.trigger} axis='e' />
            <ResizeTrigger css={styles.trigger} axis='w' />
            <ResizeTrigger css={styles.trigger} axis='s' />
            <ResizeTrigger css={styles.trigger} axis='ne' />
            <ResizeTrigger css={styles.trigger} axis='se' />
            <ResizeTrigger css={styles.trigger} axis='sw' />
            <ResizeTrigger css={styles.trigger} axis='nw' />
          </Content>
        </Positioner>
      </Portal>
    </FloatingPanel.Root>
  );
};
