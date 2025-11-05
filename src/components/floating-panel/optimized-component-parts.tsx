import { FloatingPanel } from '@ark-ui/react/floating-panel';
import {
  createSlotRecipeContext,
  type HTMLChakraProps,
} from '@chakra-ui/react';
import { floatingPanelRecipe } from './floating-panel-recipe';

const { withContext, withRootProvider } = createSlotRecipeContext({
  recipe: floatingPanelRecipe,
});

export const Root = withRootProvider<FloatingPanel.RootProps>(FloatingPanel.Root);

export const Positioner = withContext<HTMLDivElement, PositionerProps>(
  FloatingPanel.Positioner,
  'positioner'
);

export const Content = withContext<HTMLDivElement, ContentProps>(
  FloatingPanel.Content,
  'content'
);

export const Control = withContext<HTMLDivElement, ControlProps>(
  FloatingPanel.Control,
  'control'
);

export const Header = withContext<HTMLDivElement, HeaderProps>(
  FloatingPanel.Header,
  'header'
);

export const Title = withContext<HTMLDivElement, TitleProps>(
  FloatingPanel.Title,
  'title'
);

export const ResizeTrigger = withContext<HTMLDivElement, ResizeTriggerProps>(
  FloatingPanel.ResizeTrigger,
  'resize-trigger'
);

export const Body = withContext<HTMLDivElement, BodyProps>(
  FloatingPanel.Body,
  'body'
);

export const DragTrigger = FloatingPanel.DragTrigger;
export const Trigger = FloatingPanel.Trigger;
export const CloseTrigger = FloatingPanel.CloseTrigger;
export const StageTrigger = FloatingPanel.StageTrigger;

////Types

type PositionerProps = HTMLChakraProps<
  'div',
  FloatingPanel.PositionerBaseProps
>;

type ContentProps = HTMLChakraProps<'div', FloatingPanel.ContentBaseProps>;

type ControlProps = HTMLChakraProps<'div', FloatingPanel.ControlBaseProps>;

type HeaderProps = HTMLChakraProps<'div', FloatingPanel.HeaderBaseProps>;

type TitleProps = HTMLChakraProps<'div', FloatingPanel.TitleBaseProps>;

type ResizeTriggerProps = HTMLChakraProps<
  'div',
  FloatingPanel.ResizeTriggerBaseProps
>;

type BodyProps = HTMLChakraProps<'div', FloatingPanel.BodyBaseProps>;
