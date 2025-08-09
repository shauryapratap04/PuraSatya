'use server';

import { generateCleanLabelBadge, type CleanLabelBadgeInput } from '@/ai/flows/clean-label-badge';

export async function getCleanLabelBadge(prevState: any, formData: FormData) {
  const ingredientList = formData.get('ingredients') as string;

  if (!ingredientList || ingredientList.trim().length === 0) {
    return { badgeText: '', error: 'Please enter a list of ingredients.' };
  }
  
  try {
    const input: CleanLabelBadgeInput = { ingredientList };
    const result = await generateCleanLabelBadge(input);
    return { badgeText: result.badgeText, error: null };
  } catch (e) {
    console.error(e);
    return { badgeText: '', error: 'Failed to generate badge. Please try again.' };
  }
}
