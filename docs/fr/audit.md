---
description: "Audit de bibliothèque dans CineRename : détectez en ligne les épisodes manquants, repérez les anomalies de nommage et nettoyez résidus et dossiers vides en un clic."
---

# Audit de bibliothèque

Le module **Audit de bibliothèque** inspecte toute une racine multimédia pour repérer les épisodes manquants, les anomalies de nommage, les fichiers résiduels et les dossiers vides sans rien modifier avant votre validation.

## Détection en ligne des épisodes manquants

Sélectionnez votre dossier de séries et activez la **vérification en ligne des épisodes manquants** :

1. CineRename regroupe les épisodes présents sur disque par série et par saison selon l'ordre choisi (**Diffusion**, **DVD**, **Absolu** ou **Alternatif**).
2. Il compare votre inventaire local avec la liste officielle TheTVDB / TVmaze.
3. Les épisodes manquants sont listés saison par saison pour repérer immédiatement les trous dans votre collection.

::: tip Confidentialité
Seuls le titre/ID de la série et l'ordre d'épisodes choisi sont interrogés en ligne. Vos chemins locaux et fichiers vidéo ne quittent jamais votre machine.
:::

## Nettoyage sécurisé en un clic

L'Audit identifie également les éléments nettoyables sans risque :

- **Résidus autorisés (liste blanche)** — fichiers parasites de téléchargement (`.url`, `.txt`, clips `sample`, etc.) filtrés strictement par liste blanche.
- **Dossiers vides** — anciens dossiers de saison ou de téléchargement laissés vides après un déplacement ou un nettoyage.
- **Anomalies de nommage et sous-titres** — fichiers non appariés, tags de langue manquants ou arborescence incohérente.

Chaque nettoyage affiche la liste exacte des éléments concernés avant exécution et privilégie la **Corbeille système**.

## Modules associés

- [Doublons](/fr/duplicates) — détecter doublons exacts SHA-256 et multi-qualités
- [Studio](/fr/studio) — renommer, éditer les NFO en ligne et structurer vos dossiers
- [Pipeline d'automatisation](/fr/auto-mode) — nettoyage automatique des résidus après renommage
