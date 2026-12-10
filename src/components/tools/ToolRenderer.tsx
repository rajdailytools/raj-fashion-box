import React from 'react';
import { OutfitColorCombinationGenerator } from './OutfitColorCombinationGenerator';
import { PersonalColorPaletteFinder } from './PersonalColorPaletteFinder';
import { DressSizeCalculator } from './DressSizeCalculator';
import { BodyMeasurementCalculator } from './BodyMeasurementCalculator';
import { ClothingSizeConverter } from './ClothingSizeConverter';
import { ShoeSizeConverter } from './ShoeSizeConverter';
import { BraSizeCalculator } from './BraSizeCalculator';
import { RingSizeConverter } from './RingSizeConverter';
import { FashionOutfitPlanner } from './FashionOutfitPlanner';
import { WardrobeOrganizer } from './WardrobeOrganizer';
import { CapsuleWardrobePlanner } from './CapsuleWardrobePlanner';
import { OutfitCostCalculator } from './OutfitCostCalculator';
import { ClothingFabricCalculator } from './ClothingFabricCalculator';
import { SewingMeasurementConverter } from './SewingMeasurementConverter';
import { FashionColorMatchingTool } from './FashionColorMatchingTool';
import { FashionStyleQuiz } from './FashionStyleQuiz';
import { ClothingDiscountCalculator } from './ClothingDiscountCalculator';
import { FashionBudgetPlanner } from './FashionBudgetPlanner';

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case 'outfit-color-combination-generator':
      return <OutfitColorCombinationGenerator />;
    case 'personal-color-palette-finder':
      return <PersonalColorPaletteFinder />;
    case 'dress-size-calculator':
      return <DressSizeCalculator />;
    case 'body-measurement-calculator':
      return <BodyMeasurementCalculator />;
    case 'clothing-size-converter':
      return <ClothingSizeConverter />;
    case 'shoe-size-converter':
      return <ShoeSizeConverter />;
    case 'bra-size-calculator':
      return <BraSizeCalculator />;
    case 'ring-size-converter':
      return <RingSizeConverter />;
    case 'fashion-outfit-planner':
      return <FashionOutfitPlanner />;
    case 'wardrobe-organizer':
      return <WardrobeOrganizer />;
    case 'capsule-wardrobe-planner':
      return <CapsuleWardrobePlanner />;
    case 'outfit-cost-calculator':
      return <OutfitCostCalculator />;
    case 'clothing-fabric-calculator':
      return <ClothingFabricCalculator />;
    case 'sewing-measurement-converter':
      return <SewingMeasurementConverter />;
    case 'fashion-color-matching-tool':
      return <FashionColorMatchingTool />;
    case 'fashion-style-quiz':
      return <FashionStyleQuiz />;
    case 'clothing-discount-calculator':
      return <ClothingDiscountCalculator />;
    case 'fashion-budget-planner':
      return <FashionBudgetPlanner />;
    default:
      return null;
  }
}
