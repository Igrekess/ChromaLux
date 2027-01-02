# ChromaLux 0.9.6.2 bêta · 2 janvier 2027

Vos photos, sessions, réglages et préréglages restent en place.

## À faire après la mise à jour : installer le nouveau pack de pellicules

Cette version demande **ChromaLux Film Essentials 0.9.6.2**. Au premier lancement, ChromaLux vous propose de le télécharger ; double-cliquez ensuite dessus pour l’installer. En attendant, les photos tirées avec les pellicules et les papiers du pack s’affichent sans eux ; leurs réglages sont conservés. Si vous n’utilisez pas de pack, rien ne change.

## Simulateur de film

- **Des pellicules relevées à nouveau** : 39 pellicules ont été numérisées une nouvelle fois par ChromaLux, directement sur les fiches techniques des fabricants. Vos photos les suivent d’elles-mêmes ; leur rendu peut changer un peu, et les diapositives Fujifilm Velvia 50 et Provia 100 (RDP II) deviennent plus saturées.
- **Douze pellicules de plus**, 90 en tout : Agfa Scala 200x et APX 25, Fujifilm Velvia (RVP), Astia 100F, Natura 1600, Neopan 400 Presto et 1600 Super Presto, Kodak Portra 160VC, Plus-X 125, Technical Pan, HIE et Vision 500T 5279.
- **Cinq papiers de plus** : Ilford Multigrade FB Classic et FB Warmtone, Agfa Multicontrast Classic, Kodak Azo et Fujifilm Fujiflex.
- **Papiers rangés par famille** : dans la liste, les papiers couleur, les papiers noir et blanc, les papiers pour diapositives et les films de tirage cinéma ont chacun leur titre, comme les pellicules.
- **Ton du tirage** : sur un papier noir et blanc, choisissez la couleur du tirage, de neutre à brun, avec ou sans support ivoire. Chaque papier s’ouvre sur son propre ton : chaud pour le Multigrade FB Warmtone, neutre pour les autres. La clarté et le contraste ne changent pas.

## Capture et dossiers surveillés

- **Dossiers surveillés** : choisissez un dossier où une autre application écrit ses photos ; chacune arrive dans la session ouverte comme une capture connectée. Pour chaque dossier, les photos restent sur place ou sont déplacées dans votre dossier de capture.
- **Capture externe** (ChromaLux Pro) : l’appareil reste connecté à Capture One, et ses photos arrivent dans ChromaLux. Dans l’activité Tethering, un écran d’appareil montre et change le mode, la vitesse, l’ouverture, la sensibilité, la correction d’exposition et la balance des blancs ; vous déclenchez et ouvrez la visée de Capture One depuis ChromaLux. Capture One Pro doit être ouvert sur ce Mac ; macOS vous demande votre accord une fois.

## Tri des photos

- **Nouvelle activité Trier**, juste après Photothèque, avec deux modules : **Séries** et **Visages**.
- **Séries** réunit les photos qui se ressemblent ; un curseur règle la ressemblance. `N` et `⇧N` passent d’une série à l’autre. `K` retient la photo affichée et rejette les autres de sa série ; un seul `⌘Z` annule tout.
- **Visages** montre de près chaque visage de la photo. Cliquez sur l’un d’eux pour l’ouvrir à 100 %. Les visages sont développés avec vos réglages.
- **Critères et filtres** (Préversion expérimentale) : ChromaLux regarde les **yeux**, la **netteté** et l’**exposition** de chaque photo. Cochez les critères qui comptent pour vous, puis allumez les lignes à voir ; les autres photos sont masquées dans la série et dans le Navigateur :
  - **Aucun défaut détecté** : les photos bonnes pour tous les critères cochés.
  - **Défauts détectés** : yeux fermés, floue, sous-exposée, surexposée.
  - **À vérifier** et **Impossible à dire** : les photos que vous devez regarder vous-même.
  - Le **Type de photos** dit ce qui doit être net : portrait, mode, groupe, nature morte et publicité. Le **Seuil de netteté** et les deux limites d’exposition se règlent.
  - **Votre avis** : dites vous-même si une photo est nette, si les yeux sont ouverts ou si l’exposition est bonne. Votre avis passe avant celui de ChromaLux.
- **La plus nette de la série** (Préversion expérimentale) : ChromaLux compare les yeux de la même personne d’une photo à l’autre ou, sans visage, les mêmes détails du sujet. `⇧K` affiche la photo la plus nette.
- **ChromaLux ne choisit rien à votre place** : aucune photo n’est retenue ou rejetée sans votre geste.

## Retrouver une sélection

- **Nom de l’album** : choisissez entre **Sélection client** et **Sélection photographe**, ou tapez le vôtre. ChromaLux vous propose ensuite le même choix pour la liste suivante.

## Métadonnées IA

- **Une description par série** : ChromaLux réunit les photos qui se ressemblent, n’en fait analyser qu’une par série et donne son texte aux autres. Vous réglez la ressemblance avec un curseur et vous voyez les séries avant de lancer. Vous pouvez aussi demander une seule description pour toute la sélection.
- **À l’importation et en capture connectée** aussi, une photo qui ressemble à une autre déjà décrite reçoit son texte.
- **Une consigne pour chaque shoot**, tapée ou dictée : dites ce que les photos montrent et les mots à employer. Vous pouvez y joindre le client, la campagne, le lieu, l’équipe et la date ; ChromaLux montre ce qui sera envoyé. Le budget ne part jamais.
- **Des mots-clés plus réguliers** : un mot déjà employé dans la session garde son écriture, sans doublon au singulier et au pluriel.

## Brief

- **Réaliser les demandes avec l’IA** (Préversion expérimentale) : un modèle ComfyUI ou Photoshop exécute les retouches demandées zone par zone, chacune dans son calque. Vous relisez les textes, vous lancez et vous continuez à travailler, même sur une autre photo. Un message vous prévient quand les retouches sont prêtes : vous les approuvez aussitôt, ou vous ouvrez la photo pour les refuser ou les refaire avec un autre texte. ChromaLux peut aussi les approuver lui-même. Les simples réglages, comme « plus lumineux », vous sont signalés et laissés.

## Recadrage

- **Étendre la photo hors du cadre** (Préversion expérimentale) : cochez **Étendre hors de la photo** dans le module Recadrage ou dans le menu de l’outil Recadrer, tirez le cadre au-delà des bords, jusqu’à la moitié de la photo de chaque côté, puis appuyez sur **Entrée**. **ComfyUI** ou **Photoshop**, au choix, crée la partie ajoutée, un côté après l’autre, chacun dans un calque. L’intérieur de la photo ne change pas, sauf une bande étroite au raccord, et vous pouvez continuer à travailler pendant ce temps. **Cmd+Z** reprend toute l’extension en une fois ; supprimer un calque « Extension » retire aussi son côté du cadre, et supprimer le dernier rend le recadrage d’avant.
- **Cadre libre, damier gris** : cocher **Étendre hors de la photo** passe le format sur **Libre** ; vous pouvez ensuite en choisir un autre. Tant qu’une partie n’est pas remplie, un damier gris la montre dans la visionneuse, sur les vignettes du Navigateur et dans ChromaLux Live.
- **Accordée à la photo** : les couleurs sont raccordées et le bruit suit celui de la photo. Avec ComfyUI et **SeedVR2**, la partie ajoutée est aussi redessinée avec des détails fins.
- **À vérifier avant de livrer** : le contenu ajouté est inventé, et un côté est parfois à refaire. Dans l’activité Retouche, **Générer à nouveau** garde chaque essai. À l’export, ChromaLux vous avertit si une partie est encore vide.

## IA générative

- **Effacer un grand objet** : le nouveau modèle ComfyUI **Qwen-Image-Edit** suit une consigne simple, comme « Enlever la grue », et prolonge le décor derrière. Ses fichiers s’installent dans votre ComfyUI ; **Tester**, dans les réglages, nomme ceux qui manquent.

## Calques

- **Rouvrir une retouche depuis le panneau Calques** : un clic droit sur un calque venu de Photoshop, d’un autre éditeur ou de l’IA générative rouvre son document, avec ses calques. Le même menu permet de renommer ou de supprimer tout calque.
- **Supprimer un calque avec la touche Effacer** : juste après un clic dans la palette des calques, `⌫` supprime le calque choisi, pas la photo. Un liseré de couleur montre lequel ; `⌘Z` le remet.

## Signature des photos

- **Plusieurs photographes sur le même Mac** : chacun a sa clé de signature et son registre. Créez une clé pour un nouveau photographe, ou importez la sienne : les autres restent.
- **Chaque session dit qui signe** : le champ **Signé par** vaut pour l’importation, la capture connectée et l’export. Si la clé demandée n’est pas sur ce Mac, les photos l’attendent ; elles ne sont jamais signées au nom d’un autre.

## Paquets .clx

- **Paquets plus légers** : les nouveaux paquets sont compressés sans aucune perte, l’original en ressort à l’octet près. Les RAW non compressés et les images de retouche y gagnent le plus. Un paquet compressé s’ouvre avec la 0.9.6.2 ou une version plus récente ; pour ne pas compresser, décochez **Compresser les nouveaux paquets** dans **Réglages > Édition**, ou **Compresser le paquet (sans perte)** dans le module Export.
- **Enregistrer un réglage dans un paquet .clx** est bien plus rapide : la photo n’est plus réécrite à chaque fois.
- **Emballer dès l’arrivée des photos** : cochez **Emballer en .clx** dans **Après l’import**, ou dans la capture connectée. ChromaLux range alors chaque RAW, ses réglages et ses métadonnées dans un seul fichier, sans vous interrompre : après l’importation, ou une fois l’appareil débranché. **Le RAW d’origine va dans la Corbeille quand son paquet est vérifié** ; il est aussi dans le paquet. Cette option est décochée au départ et ne s’utilise pas avec un manifeste ASC-MHL.
- **Une image finie dans le paquet** : cochez **Inclure l’image finie** dans **Réglages > Édition**, ou dans le module Export. Le paquet contient alors aussi un TIFF en pleine définition, en 8 ou 16 bits, dans le profil de votre choix, que d’autres logiciels peuvent lire. Un clic droit sur un paquet, puis **Paquet**, permet de l’ajouter ou de la mettre à jour après un changement de réglage. Les photos emballées dès leur arrivée n’en ont pas au départ.

## Corrections

- **Flèches après une note** : quand un filtre masque la photo que vous venez de noter, la flèche passe à la photo suivante, au lieu de revenir à la première.
- **Tri par note ou par couleur** : les photos gardent leur place pendant que vous les notez. Choisissez de nouveau le tri, ou changez de dossier, pour les reclasser.
- **Activité Retouche** : elle disparaissait quand on choisissait certains espaces de travail, et **Complet par défaut** la ramenait avec un seul onglet. Elle revient aussitôt avec tous ses onglets, et les interfaces touchées sont remises en ordre au premier lancement.
- **Remplir une zone avec Photoshop sans rien écrire** : Photoshop complète la zone d’après ce qui l’entoure, au lieu de répondre par une erreur.
- **Nom d’un modèle** : le modèle de Google proposé avec Photoshop s’affiche sous son vrai nom, **Gemini 3.1 (Nano Banana 2)**.
- **Ciels surexposés** : sur l’aperçu, le passage du bleu au blanc ne montre plus de liseré vert ou cyan. Les exports en pleine définition n’avaient pas ce défaut. Les aperçus se recalculent à la première ouverture.
- **Session rouverte vide** : une session dont la dernière photo affichée était un paquet .clx retrouve ses photos à l’ouverture.
- **Paquets dans le navigateur** : un paquet garde sa place quand vous changez un réglage. Il garde aussi la date, le boîtier, l’objectif et l’exposition de sa photo, pour le tri et la recherche ; un paquet plus ancien les reçoit à son prochain enregistrement.
- **Emballer une photo** ne laisse plus de fichier .xmp à côté du paquet.

---

# ChromaLux 0.9.6.2 beta · 2 January 2027

Your photos, sessions, settings and presets stay in place.

## After the update: install the new film pack

This version needs **ChromaLux Film Essentials 0.9.6.2**. The first time it opens, ChromaLux offers to download it; then double-click the file to install it. Until then, photos that use the films and papers of the pack are shown without them; their settings are kept. If you do not use a pack, nothing changes.

## Film Simulator

- **Films traced again**: ChromaLux has traced 39 films once more, straight from the manufacturers' data sheets. Your photos follow them without any action; their look may change a little, and the Fujifilm slide films Velvia 50 and Provia 100 (RDP II) become more saturated.
- **Twelve more films**, 90 in all: Agfa Scala 200x and APX 25, Fujifilm Velvia (RVP), Astia 100F, Natura 1600, Neopan 400 Presto and 1600 Super Presto, Kodak Portra 160VC, Plus-X 125, Technical Pan, HIE and Vision 500T 5279.
- **Five more papers**: Ilford Multigrade FB Classic and FB Warmtone, Agfa Multicontrast Classic, Kodak Azo and Fujifilm Fujiflex.
- **Papers grouped by family**: in the list, color papers, black-and-white papers, papers for slides and cinema print films each have their own heading, as the films do.
- **Print tone**: on a black-and-white paper, choose the color of the print, from neutral to brown, with or without an ivory base. Each paper opens with its own tone: warm for Multigrade FB Warmtone, neutral for the others. Lightness and contrast do not change.

## Capture and watched folders

- **Watched folders**: choose a folder where another application writes its photos; each one comes into the open session like a tethered capture. For each folder, the photos stay there or are moved to your capture folder.
- **External Capture** (ChromaLux Pro): the camera stays connected to Capture One, and its photos come into ChromaLux. In the Tethering activity, a camera screen shows and changes the mode, shutter speed, aperture, sensitivity, exposure compensation and white balance; you take photos and open Capture One’s live view from ChromaLux. Capture One Pro must be open on this Mac; macOS asks for your permission once.

## Culling

- **New Cull activity**, right after Library, with two modules: **Series** and **Faces**.
- **Series** groups the photos that look alike; a slider sets the likeness. `N` and `⇧N` go from one series to another. `K` picks the photo shown and rejects the rest of its series; a single `⌘Z` undoes it all.
- **Faces** shows each face of the photo up close. Click one to open it at 100 %. The faces are developed with your adjustments.
- **Criteria and filters** (Experimental Preview): ChromaLux looks at the **eyes**, the **sharpness** and the **exposure** of each photo. Tick the criteria that matter to you, then turn on the lines you want to see; the other photos are hidden in the series and in the Browser:
  - **No defect detected**: the photos that are good for every criterion ticked.
  - **Defects detected**: eyes closed, blurred, underexposed, overexposed.
  - **To check** and **Cannot tell**: the photos you have to look at yourself.
  - The **Type of photos** says what must be sharp: portrait, fashion, group, still life and advertising. The **Sharpness threshold** and both exposure limits can be set.
  - **Your Opinion**: say yourself whether a photo is sharp, whether the eyes are open or whether the exposure is right. Your opinion goes before what ChromaLux reads.
- **The sharpest of the series** (Experimental Preview): ChromaLux compares the eyes of the same person from one photo to another or, without a face, the same details of the subject. `⇧K` shows the sharpest photo.
- **ChromaLux never chooses for you**: no photo is picked or rejected unless you do it.

## Find a selection

- **Album name**: choose **Client Selection** or **Photographer Selection**, or type your own. ChromaLux then offers the same choice for the next list.

## AI metadata

- **One description per series**: ChromaLux groups the photos that look alike, has only one per series analyzed and gives its text to the others. You set the similarity with a slider and see the series before you start. You can also ask for a single description for the whole selection.
- **During import and tethered capture** too, a photo that looks like one already described receives its text.
- **Instructions for each shoot**, typed or dictated: say what the photos show and which words to use. You can add the client, the campaign, the place, the team and the date; ChromaLux shows what will be sent. The budget never leaves your Mac.
- **More consistent keywords**: a word already used in the session keeps its spelling, with no singular and plural duplicates.

## Brief

- **Make the Requests with AI** (Experimental preview): a ComfyUI model or Photoshop does the retouching requested area by area, each in its own layer. You review the texts, start, and keep working, even on another photo. A message tells you when the retouches are ready: approve them right away, or open the photo to refuse them or redo them with another text. ChromaLux can also approve them itself. Plain adjustments, such as "brighter", are pointed out to you and left alone.

## Crop

- **Extend a photo beyond its frame** (Experimental Preview): turn on **Extend beyond the photo** in the Crop module or in the menu of the Crop tool, pull the frame past the edges, by up to half the photo on each side, then press **Return**. **ComfyUI** or **Photoshop**, as you choose, makes the added part, one side after the other, each in a layer. The inside of the photo does not change, except for a narrow strip at the join, and you can keep working meanwhile. **Cmd+Z** takes back the whole extension at once; deleting an “Extension” layer also takes its side off the frame, and deleting the last one brings back the crop you had before.
- **Free frame, grey checkerboard**: turning on **Extend beyond the photo** sets the ratio to **Free**; you can then choose another one. Until a part is filled, a grey checkerboard shows it in the viewer, on the Browser thumbnails and in ChromaLux Live.
- **Matched to the photo**: the colours are blended at the join and the noise follows the noise of the photo. With ComfyUI and **SeedVR2**, the added part is also redrawn with fine detail.
- **Check before you deliver**: what is added is invented, and a side sometimes has to be made again. In the Retouch activity, **Generate Again** keeps every try. On export, ChromaLux warns you when a part is still empty.

## Generative AI

- **Erase a large object**: the new ComfyUI model **Qwen-Image-Edit** follows a simple instruction, such as "Remove the crane", and continues the scene behind it. Its files are installed in your ComfyUI; **Test**, in the settings, names the ones that are missing.

## Layers

- **Reopen a retouch from the Layers panel**: right-click a layer that comes from Photoshop, another editor or generative AI to reopen its document, with its layers. The same menu renames or deletes any layer.
- **Delete a layer with the Delete key**: right after a click in the layer palette, `Delete` removes the selected layer, not the photo. A coloured edge shows which one; `⌘Z` brings it back.

## Signing photos

- **Several photographers on the same Mac**: each has their own signing key and register. Create a key for a new photographer, or import theirs: the others stay.
- **Each session says who signs**: the **Signed by** field applies to import, tethered capture and export. If the key it needs is not on this Mac, the photos wait for it; they are never signed in someone else's name.

## .clx packages

- **Lighter packages**: new packages are compressed without any loss, and the original comes out identical to the byte. Uncompressed RAW files and retouched pictures gain the most. A compressed package opens in 0.9.6.2 or later; to leave packages uncompressed, clear **Compress new packages** in **Settings > Editing**, or **Compress the package (lossless)** in the Export module.
- **Saving an adjustment in a .clx package** is much faster: the photo is no longer rewritten each time.
- **Pack photos as they arrive**: check **Pack as .clx** in **After Import**, or in tethered capture. ChromaLux then puts each RAW file, its settings and its metadata in a single file, without interrupting you: after the import, or once the camera is unplugged. **The original RAW file goes to the Trash when its package has been verified**; it is also inside the package. This option is off at first and cannot be used with an ASC-MHL manifest.
- **A finished picture in the package**: check **Include the finished image** in **Settings > Editing**, or in the Export module. The package then also holds a full-size TIFF, 8 or 16 bits, in the profile you choose, which other software can read. Right-click a package, then **Package**, to add it or update it after a change of settings. Photos packed as they arrive do not have one at first.

## Fixes

- **Arrows after a rating**: when a filter hides the photo you have just rated, the arrow goes on to the next photo, instead of back to the first.
- **Sorting by rating or colour**: photos keep their place while you rate them. Choose the sort order again, or change folder, to sort them again.
- **Retouch activity**: it disappeared when you chose some workspaces, and **Complete Default** brought it back with a single tab. It now comes back at once with all its tabs, and the interfaces affected are put right at the first launch.
- **Filling an area with Photoshop without typing anything**: Photoshop completes the area from what surrounds it, instead of answering with an error.
- **Name of a model**: the Google model offered with Photoshop now has its real name, **Gemini 3.1 (Nano Banana 2)**.
- **Blown-out skies**: in the preview, the passage from blue to white no longer shows a green or cyan fringe. Full-size exports did not have this defect. Previews are worked out again the first time you open them.
- **Session reopened empty**: a session whose last displayed photo was a .clx package finds its photos again when it opens.
- **Packages in the browser**: a package keeps its place when you change an adjustment. It also keeps the date, camera, lens and exposure of its photo, for sorting and searching; an older package receives them the next time it is saved.
- **Packing a photo** no longer leaves an .xmp file next to the package.
