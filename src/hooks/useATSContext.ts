import { createContext, useContext } from 'react';
import { useATS } from './useATS';

type ATSContextType = ReturnType<typeof useATS>;

export const ATSContext = createContext<ATSContextType>(null as any);

export function useATSContext(): ATSContextType {
  return useContext(ATSContext);
}
