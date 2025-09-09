'use client';

import { createSlatePlugin } from 'platejs';
import { FormInputIcon } from 'lucide-react';

import { FloatingInputElement } from '@/components/ui/floating-input-node';

export const FloatingInputPlugin = createSlatePlugin({
  key: 'floatingInput',
  node: {
    isElement: true,
    isVoid: false,
    component: FloatingInputElement,
  },
});

export const FloatingInputKit = [
  FloatingInputPlugin,
];
