import { projects } from "@/content/projects";
import type { Activity, Project } from "@/content/types";

export type ProgrammeItem = { project: Project; activity: Activity };

export function programmeItems(match: (activity: Activity) => boolean) {
  return projects.flatMap((project) =>
    project.activities.filter(match).map((activity) => ({ project, activity })),
  );
}

export function projectPictures(project: Project) {
  return project.archivePhotos?.length ? project.archivePhotos : [project.cover];
}
