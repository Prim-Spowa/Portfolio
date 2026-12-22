import raw from './projects.json';

/** Entrée de `projects.json` : pour ajouter un projet, ajouter un objet dans ce fichier puis redéployer. */
export interface Project {
  id: string;
  titre: string;
  description?: string;
  technologies?: string[];
  lien?: string;
  categorie?: string;
}

export const PROJECTS: readonly Project[] = raw;
