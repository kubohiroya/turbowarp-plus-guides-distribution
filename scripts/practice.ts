import {addStars} from './star.ts';

export function addPractice(project: any, files: Record<string, Uint8Array>, layer: number) {
  addStars(project, files, layer);
  const practiceIndex = project.targets.findIndex((target: any) => target.name === '星の練習');
  project.targets.splice(1, 0, project.targets.splice(practiceIndex, 1)[0]);
}
