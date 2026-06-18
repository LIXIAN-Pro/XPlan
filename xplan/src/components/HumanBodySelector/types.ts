export type BodyPart = 'chest' | 'back' | 'shoulder' | 'arm' | 'abs' | 'core' | 'leg';

export interface HumanBodySelectorProps {
  selectedParts: BodyPart[];
  onToggle?: (part: BodyPart) => void;
}
