---
description: "Notes de version et historique des mises à jour de CineRename : nouveautés, correctifs Windows/macOS/Linux, améliorations NAS et CLI."
---

# Notes de version

Cette page liste les versions de CineRename de la plus récente à la plus ancienne. Les téléchargements sont disponibles depuis la page principale.

<!-- CINERENAME_RELEASE_HISTORY_START -->

## CineRename v0.5.26

Publié le 2027-01-01.

### Points importants

- Ajout d'un catalogue local persistant avec scan incrémental pour ne traiter que les fichiers nouveaux ou modifiés.
- Réutilisation des identifications validées et accélération du Studio et de l'Audit sur les grandes bibliothèques et NAS.
- Ajout des réglages et statistiques du catalogue local dans Paramètres → Avancé.

## CineRename v0.5.25

Publié le 2027-01-01.

### Points importants

- Passage à CineRename Pro plus rapide directement depuis la fenêtre de mise à niveau.
- Mise en page améliorée de l'écran Licence sur les fenêtres plus étroites.
- Améliorations générales de stabilité et de fiabilité.

## CineRename v0.5.24

Publié le 2027-01-01.

### Points importants

- Refonte visuelle de l'interface avec des palettes sombre et claire plus sobres, des contours affinés et des alignements harmonisés sur tous les écrans (Studio, Historique, Sous-titres, Doublons, Audit, Paramètres et Licence).
- Amélioration de la lisibilité et de l'accessibilité : contrastes renforcés (y compris avec les couleurs d'accent personnalisées), tailles de texte harmonisées et navigation clavier complétée.
- Interface plus cohérente dans les listes, les tableaux, les fenêtres de dialogue et les icônes, avec des libellés simplifiés.
- Meilleur rendu typographique pour l'interface en chinois.

## CineRename v0.5.23

Publié le 2026-12-31.

### Points importants

- Ajout du choix de l'ordre des épisodes (diffusion, DVD, absolu, alternatif), des modèles de dossiers, des profils Emby et Infuse et de l'analyse MediaInfo intégrée.
- Ajout de l'édition en ligne et des outils par lot dans le Studio, du clonage reflink, des métadonnées xattr, du nettoyage automatique des résidus et dossiers vides et de la mise à la corbeille des doublons.
- Amélioration de l'Audit (détection en ligne des épisodes manquants et nettoyage en un clic) et des Sous-titres (conversion FPS, pistes intégrées, téléchargement par lot, Podnapisi et SubDL).
- Ajout de l'éditeur NFO enrichi, des visuels Fanart.tv, de l'actualisation Emby et Kodi, de nouveaux hooks (Telegram, ntfy, Gotify, scripts locaux) et des clients SABnzbd, NZBGet, Deluge et rTorrent.
- Ajout de l'export/import JSON des réglages sans secrets et d'un assistant IA optionnel pour les modèles (Ollama local ou point de terminaison HTTPS compatible OpenAI).

## CineRename v0.5.22

Publié le 2026-12-29.

### Points importants

- Amélioration de la fiabilité sous Windows (disques externes, partages réseau et mises à jour).
- Amélioration de l'affichage adaptatif dans les Paramètres et dans l'interface.

## CineRename v0.5.21

Publié le 2026-12-28.

### Points importants

- Ajout d'options de récupération dans l'Historique et le Studio pour réessayer ou débloquer un lot de renommage interrompu.
- Amélioration de la stabilité et des performances sur les gros lots Windows ainsi que dans l'interface Web distante et la CLI.

## CineRename v0.5.20

Publié le 2026-12-27.

### Points importants

- Amélioration de la présentation des offres et des informations tarifaires dans l'application.
- Amélioration de la gestion des erreurs de renommage sur macOS.

## CineRename v0.5.19

Publié le 2026-12-26.

### Points importants

- Meilleure reconnaissance dès l'import pour les films et séries nommés simplement (sans année ni tags) et les dossiers internationaux.
- Prise en charge améliorée des titres en alphabets non latins et des rips de disques.
- Amélioration de la stabilité du renommage sur macOS et correctifs généraux.

## CineRename v0.5.18

Publié le 2026-12-18.

### Points importants

- Correction de la correspondance automatique des métadonnées à l'import lorsqu'aucun fournisseur n'est défini dans le preset actif ni dans les paramètres globaux (repli automatique vers une source compatible configurée comme TheTVDB ou TVmaze, tout en respectant les choix explicites).
- Amélioration de l'analyse des années pour les titres contenant une année (ex. `Blade Runner 2049`, `1917`, `2001`), gestion des apostrophes dans la recherche TheTVDB et correction des années dans l'index intégré (`The Dark Knight`, `The Dark Knight Rises`).
- Sérialisation de l'hydratation des affiches en arrière-plan avec des files d'attente asynchrones bornées pour éviter les échecs sur les gros lots.
- Correction de l'alignement des interrupteurs dans les paramètres et du contraste du bouton Supprimer dans les presets.

## CineRename v0.5.17

Publié le 2026-12-08.

### Points importants

- Changement des fonctionnalités pour le plan gratuit.

## CineRename v0.5.16

Publié le 2026-11-18.

### Points importants

- Refonte des thèmes clair et sombre avec un meilleur contraste, affichage adapté aux fenêtres compactes, navigation complète au clavier, sélection étendue via `Maj+Clic` et glisser-déposer fiabilisé dans le Studio.
- Correction des parcours clés dans Sous-titres (conservation des décalages négatifs, import direct sans retour visuel vers le Studio), Doublons, Historique (recherche par nom de fichier dans les lots repliés et compteurs par filtre exacts) et Audit (conservation du statut ignoré lors des exports CSV/JSON).
- Refonte complète de l’interface Web sans tête avec explorateur de dossiers serveur, tableaux structurés pour l’aperçu, l’historique et l’audit, vérification du jeton à la connexion et sélecteur de thème clair/sombre.
- Accélération des grands lots grâce à la virtualisation du rendu dans le Studio, au partage des observateurs, à l’indexation des correspondances de sous-titres et d’épisodes ainsi qu’à la mise en lot des écritures SQLite.
- Maintien des partages réseau SMB montés lors d’une annulation tardive, masquage garanti des secrets enregistrés dans l’interface et les journaux, et renforcement du décompactage d’archives, des protections SSRF et de la limitation de débit WebUI.

## CineRename v0.5.15

Publié le 2026-11-06.

### Points importants

- Sur macOS, CineRename peut connecter automatiquement un partage SMB configuré avant un transfert vers votre NAS et, si vous le souhaitez, le déconnecter une fois le lot terminé avec succès.

## CineRename v0.5.14

Publié le 2026-11-04.

### Points importants

- Signale les fichiers ou médias déjà présents à destination, avec un choix explicite pour conserver une autre version.
- Corrige les fichiers déjà déplacés signalés comme manquants lors de l’actualisation d’un lot partiel.
- Améliore la lisibilité du bilan et l’affichage du Studio dans les petites fenêtres et les différentes langues.
- Adapte les menus macOS avec des commandes d’import, de navigation et d’aide.

## CineRename v0.5.13

Publié le 2026-10-28.

### Points importants

- Fiabilise l’annulation et la reprise des lots, avec une meilleure restauration des fichiers et des messages de récupération plus clairs.
- Permet de masquer le bilan du Studio pendant un traitement et de le rouvrir depuis la barre d’état.

## CineRename v0.5.12

Publié le 2026-10-28.

### Points importants

- Corrige un blocage au lancement sur Mac en supprimant la dépendance à une bibliothèque Homebrew externe.
- Fiabilise le redémarrage après une mise à jour sur macOS.
- Améliore la conservation du texte copié dans le presse-papier sous Linux.

## CineRename v0.5.11

Publié le 2026-10-28.

### Points importants

- Résout le crash au lancement sur les Mac dotés de puces Apple Silicon (série M) lié aux restrictions du Hardened Runtime en signature ad-hoc.
- Élimine les demandes répétées de mot de passe du trousseau d'accès macOS au démarrage et lors de l'accès aux identifiants.
- Rétablit la copie instantanée native dans le presse-papier pour les journaux, la configuration et les données de diagnostic dans l'onglet Support.

## CineRename v0.5.10

Publié le 2026-10-27.

### Points importants

- Le Studio reste accessible pendant le traitement automatique et conserve un bilan une fois le lot terminé.
- La restauration des préférences visuelles et le redémarrage après une mise à jour sont plus fiables.
- La récupération après un déplacement ou une annulation interrompus est plus robuste.
- Les imports volumineux sont plus réactifs, y compris les archives contenant de nombreux fichiers.

## CineRename v0.5.9

Publié le 2026-10-26.

### Points importants

- Les fichiers des ZIP s’affichent avant la fin de l’import, avec une progression plus précise de l’extraction et de la vérification du cache.
- Le Studio reprend la source et le preset enregistrés pour préparer les correspondances, tout en conservant vos choix lors des ajouts et actualisations.
- La sauvegarde des réglages et l’accès au trousseau macOS sont plus fiables, avec moins de demandes répétées de mot de passe.

## CineRename v0.5.8

Publié le 2026-10-23.

### Points importants

- Jikan / MyAnimeList rejoint les sources d’animés et d’épisodes, sans compte ni clé API personnelle. AniList, Kitsu ou Jikan peuvent être définis comme source par défaut pour les animés.
- Les fichiers ajoutés aux dossiers surveillés pendant la fermeture de l’application sont récupérés à la réouverture, avec une reprise plus fiable et moins de doublons.
- La progression des transferts tient compte du volume de données transféré, et la barre d’état affiche le nouveau nom du fichier.
- Diverses corrections dans le Studio, la navigation, l’affichage au démarrage, l’enregistrement des réglages et les traductions de l’interface.

## CineRename v0.5.7

Publié le 2026-10-18.

### Points importants

- Choisissez une destination enregistrée pour les fichiers sélectionnés directement dans Studio, avec aperçu du chemin et sans modifier vos réglages d’automatisation.
- Consultez les nouveautés traduites hors ligne en cliquant sur la version installée.
- Les réglages restent accessibles pendant l’initialisation de l’index local au démarrage.

## CineRename v0.5.6

Publié le 2026-10-16.

### Points importants

- Préréglages de destinations séparées pour les films, séries et animés.
- Progression et annulation des gros transferts améliorées.
- Amélioration de l’intégrité des installateurs macOS.
- Notifications de mise à jour plus claires et plus discrètes.

## CineRename v0.5.5

Publié le 2026-10-15.

### Points importants

- **Compatibilité NAS / SMB sous macOS** : ajout d'un repli lorsque le volume réseau ne prend pas en charge le renommage exclusif, pour la préparation, la finalisation, le retour arrière et l'annulation.
- **Copies vers les volumes réseau** : la copie peut continuer si la destination ne prend explicitement pas en charge la conservation des permissions POSIX ; les véritables erreurs d'accès et d'entrée-sortie interrompent toujours l'opération.
- **Modèles de nommage** : prise en charge des espaces dans les balises comme `{ title }` et conservation du texte ressemblant à des balises dans les titres des médias.
- **Métadonnées techniques** : correction de la détection de profondeur vidéo pour des formats comme NV12 et les fichiers dont la profondeur brute est inconnue.
- **Synchronisation des sous-titres** : correction d'un débordement avec de grands décalages et meilleure précision de la correction de dérive sur les longues durées.
- **Cache d'archives** : prévention des plantages du nettoyage lorsque les marqueurs contiennent une date hors plage.
- **Sécurité** : mise à jour des dépendances TLS et frontend et blocage des redirections automatiques pour les hooks et le rafraîchissement Plex/Jellyfin afin de protéger les données d'authentification. Renseignez directement l'URL finale du service.
- **Performances** : réduction des allocations lors du tri naturel des chemins et du rendu des modèles.
- **Statistiques d'utilisation** : rétablissement de l'attribution entre le site et l'application et ajout d'événements de navigation entre les écrans et les paramètres.

## CineRename v0.5.4

Publié le 2026-09-13.

### Points importants

- Traduction intégrale en espagnol et chinois simplifié : prise en charge complète de l'application, détection automatique de la langue du système et recherche de sous-titres dédiée.
- Compatibilité NAS Synology & Docker : correction du démarrage du serveur WebUI (port 8787) et suppression des crashs en boucle sur les noyaux Linux ne supportant pas Landlock.
- Partages réseau Windows (UNC) : résolution des faux positifs « fichier non disponible sur le disque » lors du renommage sur des dossiers partagés (\\serveur\partage).
- Support des chemins longs et du cloud : prise en charge native des chemins de plus de 260 caractères sous Windows et compatibilité renforcée avec les dossiers synchronisés (OneDrive, Dropbox).

## CineRename v0.5.3

Publié le 2026-09-12.

### Points importants

- Active les variables MediaInfo (`{resolution}`, `{source}`, `{video_codec}`, `{audio_codec}`, `{audio_language}`, `{dynamic_range}`, `{bit_depth}`) nativement et en permanence sur tous les systèmes d’exploitation, levant les restrictions antérieures sous Windows.
- Simplifie l’éditeur de modèles avec des puces de variables toujours accessibles, un aperçu instantané en temps réel et un onglet des paramètres avancés épuré.
- Déploie un système persistant de notification des mises à jour avec bannière supérieure, widget dans la barre latérale et badges d’action directe dans la barre d’état.
- Harmonise la typographie et la linguistique française et anglaise (espaces insécables, apostrophes typographiques et alignement terminologique).
- Actualise l’ensemble de la documentation pour le CLI portable, le serveur headless et les déploiements NAS / Docker.

## CineRename v0.5.2

Publié le 2026-09-03.

### Points importants

- Rend les dossiers surveillés totalement résilients : les disques déconnectés ou chemins inaccessibles ne bloquent plus la surveillance ni la gestion des dossiers.
- Supprime définitivement les boucles de réimportation infinies de sous-titres lors des téléchargements manuels, du Mode Automatique et du renommage de sidecars.
- Améliore l'ergonomie en arrière-plan : la détection de nouveaux fichiers ne détourne plus l'écran courant et préserve les boîtes de dialogue de révision ouvertes.
- Résout le chargement infini et le blocage de fermeture dans le visualiseur de sous-titres.
- Optimise la barre d'outils du Studio avec des compteurs de conformité précis et un alignement vertical parfait des actions par ligne.
- Corrige l'ancrage et le positionnement des menus déroulants de sélection pour éviter tout débordement d'écran.
- Réduit la consommation processeur au repos pour le système de surveillance des fichiers.
- Enrichit l'onglet des dossiers surveillés avec l'ouverture directe dans le gestionnaire de fichiers natif et l'édition des libellés.

## CineRename v0.5.1

Publié le 2026-09-02.

### Points importants

- Rend les renommages plus sûrs grâce à une meilleure récupération et annulation lorsqu'un déplacement, une copie ou un renommage est interrompu.
- Rend l'historique plus fiable, pour revoir les actions terminées et revenir en arrière plus sereinement.
- Améliore la mise à jour intégrée avec des signatures mieux vérifiées et un redémarrage plus sûr après installation.
- Important sur macOS : les utilisateurs en 0.5.0 doivent installer la 0.5.1 manuellement depuis le DMG ou le PKG ; Windows et Linux peuvent continuer à utiliser la mise à jour intégrée.
- Garde un comportement de renommage cohérent entre l'application, la CLI, les builds NAS et les archives Docker.
- Améliore la stabilité de l'interface au quotidien.
- Ajoute des téléchargements plus clairs et des fichiers de vérification pour choisir le bon installateur et le contrôler si besoin.

## CineRename v0.5.0

Publié le 2026-07-09.

### Points importants

- Renommez et organisez films, series TV et animes avec une previsualisation sure avant de toucher aux fichiers.
- Profils Plex, Jellyfin et Kodi prets a l'emploi, avec dossiers media et formats capables d'inclure les IDs.
- Gestion anime avec numerotation absolue, recherche AniList/Kitsu et titres d'episodes localises via TheTVDB quand ils sont disponibles.
- Exports dry-run, historique de renommage et annulation/rollback pour securiser les grosses bibliotheques.
- Recherche de sous-titres avec OpenSubtitles, choix de langue, previsualisation, conversion et outils de decalage.
- Audit de bibliotheque, generation NFO, telechargement poster/fanart et fichiers de metadonnees pour serveurs media.
- Dossiers surveilles, pipeline automatique prudent, integrations qBittorrent / Transmission / JDownloader et workflows Pre-Arr.
- CLI headless, WebUI, TUI, scheduler, archives NAS et Docker pour les usages serveur.

<!-- CINERENAME_RELEASE_HISTORY_END -->
