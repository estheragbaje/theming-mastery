import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';
import { tabsRecipe } from './recipes/tabs-recipe';
import { buttonRecipe } from './recipes/button-recipe';
import { badgeRecipe } from './recipes/badge-recipe';
import { layerStyles } from './layer-style';
import { textStyles } from './text-styles';

const customConfig = defineConfig({
  theme: {
    tokens: {
      fonts: {
        body: { value: 'Inter, sans-serif' },
        heading: { value: 'Roboto Mono, sans-serif' },
      },
      fontSizes: {
        xs: { value: '0.75rem' },
        sm: { value: '0.875rem' },
        md: { value: '1rem' },
        lg: { value: '1.125rem' },
        xl: { value: '1.25rem' },
        '2xl': { value: '1.5rem' },
        '3xl': { value: '1.875rem' },
        '4xl': { value: '2.25rem' },
        '5xl': { value: '3rem' },
        '6xl': { value: '3.75rem' },
      },
      fontWeights: {
        normal: { value: '400' },
        medium: { value: '500' },
        bold: { value: '700' },
      },
      letterSpacings: {
        tight: { value: '-0.025em' },
        normal: { value: '0em' },
        wide: { value: '0.1em' },
      },
      lineHeights: {
        tight: { value: '1.25' },
        normal: { value: '1.5' },
        relaxed: { value: '1.75' },
      },
      colors: {
        brand: {
          50: { value: '#f7fee7' },
          100: { value: '#ecfccb' },
          200: { value: '#d9f99d' },
          300: { value: '#bef264' },
          400: { value: '#a3e635' },
          500: { value: '#84cc16' },
          600: { value: '#65a30d' },
          700: { value: '#4d7c0f' },
          800: { value: '#3f6212' },
          900: { value: '#365314' },
          950: { value: '#1a2e05' },
        },
        gray: {
          50: { value: '#f9fafb' },
          100: { value: '#f3f4f6' },
          200: { value: '#e5e7eb' },
          300: { value: '#d1d5db' },
          400: { value: '#9ca3af' },
          500: { value: '#6b7280' },
          600: { value: '#4b5563' },
          700: { value: '#374151' },
          800: { value: '#1f2937' },
          900: { value: '#111827' },
          950: { value: '#0b0f19' },
        },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: {
            value: {
              _light: '{colors.brand.500}',
              _dark: '{colors.brand.400}',
            },
          },
          contrast: {
            value: {
              _light: '{colors.brand.100}',
              _dark: '{colors.brand.700}',
            },
          },
          fg: {
            value: {
              _light: '{colors.brand.700}',
              _dark: '{colors.brand.100}',
            },
          },
          muted: {
            value: {
              _light: '{colors.brand.100}',
              _dark: '{colors.brand.800}',
            },
          },
          subtle: {
            value: {
              _light: '{colors.brand.200}',
              _dark: '{colors.brand.700}',
            },
          },
          emphasized: {
            value: {
              _light: '{colors.brand.300}',
              _dark: '{colors.brand.600}',
            },
          },
          focusRing: {
            value: {
              _light: '{colors.brand.500}',
              _dark: '{colors.brand.400}',
            },
          },
        },
      },
    },
    layerStyles,
    textStyles,
    recipes: {
      button: buttonRecipe,
      badge: badgeRecipe,
    },
    slotRecipes: {
      tabs: tabsRecipe,
    },
  },
});

export const system = createSystem(defaultConfig, customConfig);
