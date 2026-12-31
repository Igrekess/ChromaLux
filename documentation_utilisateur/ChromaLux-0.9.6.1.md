# ChromaLux 0.9.6.1 bêta · 31 décembre 2026

Vos photos, sessions, réglages et préréglages restent en place. Les aperçus de vos RAW se renouvellent une fois, en arrière-plan, au fil de vos sessions.

## Réglages en direct

- **Une image nette pendant que vous réglez** : en faisant glisser un curseur, la photo garde sa netteté, en vue ajustée comme au zoom. Clarté, Netteté, Texture et Structure se jugent pendant le geste.
- **Pas de saut au relâchement** : l’image affichée pendant le geste correspond à celle qui reste ensuite.
- **Plus fluide au zoom** : pendant le geste, ChromaLux ne calcule que la partie visible de la photo.
- **Balance des blancs en rendu Classique** : la dominante est plus régulière. Les gris moyens ne se colorent plus à l’excès, et les tons clairs suivent mieux la température choisie. Les gris légèrement teintés de vos RAW en Classique paraissent un peu plus neutres.
- **À la réouverture d’un RAW**, l’aperçu correspond à l’image recalculée : la photo ne change plus au premier réglage.

## Retouche

- **L’activité Retouche** réunit les corrections, le portrait, les vêtements, la profondeur de champ et Relight, en cinq onglets sous l’histogramme.
- **Vêtements**, nouveau module en préversion expérimentale : atténuez les plis, uniformisez une couleur, changez-la, densifiez un noir ou neutralisez un blanc. Cliquez sur **Détecter les vêtements** pour commencer.
- **Yeux, lèvres et dents** : l’iris, les lèvres et les dents ont leurs réglages, à côté du blanc de l’œil. Vous pouvez régler un seul œil.
- **Rides et sillons** : deux curseurs adoucissent les fines lignes et les plis du visage en gardant le grain de la peau. Sur un portrait déjà analysé, cliquez sur **Réanalyser**.
- **Des zones qui ne se mélangent plus** : cheveux, sourcils et peau sont séparés, et le front est pris en entier.
- **Retoucher dans Photoshop ou un autre éditeur**, en préversion expérimentale : sélectionnez une zone, ouvrez-la à la taille réelle et en 16 bits, retouchez, enregistrez. La retouche revient sur un calque, et vous pouvez rouvrir le document plus tard. Vous pouvez supprimer l’arrière-plan pour alléger le document : les parties transparentes laissent voir la photo, bords fondus compris. Le bouton est dans **Outils de correction**.
- **IA générative avec Photoshop**, en préversion expérimentale : peignez un masque, écrivez ce que vous voulez y mettre, continuez à travailler. ChromaLux garde vos essais dans le calque. Il faut Photoshop et un compte Adobe : la zone masquée et ce qui l’entoure sont envoyées à Adobe, et chaque demande utilise vos crédits. Avec certains modèles, le contour de la zone peut se voir.
- **IA générative avec votre propre ComfyUI**, en préversion expérimentale : la même zone peut être remplie par un modèle installé sur ce Mac ou sur un autre ordinateur de votre réseau, sans compte ni crédits. Donnez son adresse dans **Réglages > IA générative** et cliquez sur **Tester**. La zone masquée et ce qui l’entoure partent vers l’ordinateur que vous avez choisi, seulement quand vous le demandez. Lisez la licence du modèle avant un travail professionnel.
- **Accorder à la photo** : les couleurs et la position d’une image créée s’alignent sur la photo qui l’entoure. Décochez la case pour revoir l’image telle que le modèle l’a rendue.
- **Deux places pour ces calques** : **Sous les réglages**, pour que tout reste modifiable, ou **Sur la photo gradée**, pour retoucher la photo telle que vous l’avez développée, juste avant le film et le grain. La liste des calques montre où chacun se trouve, et signale ceux qui sont à refaire après un changement de réglages.
- **Tout dans un seul fichier** : un paquet ChromaLux (`.clx`) réunit le RAW intact, ses variantes, son étalonnage et sa retouche, y compris les images venues d’un autre éditeur et leur document de travail. Vous livrez ou archivez un fichier, et la retouche se reprend sur un autre Mac.

## Relight

- **Éclairez un objet** : un flacon, une statue ou un jouet, avec sa **Matière** (mat, satiné ou brillant). Si la photo en montre plusieurs, choisissez-les par leurs vignettes, un par un ou tous ensemble.
- **Boîte à lumière et bande lumineuse** s’ajoutent à la lampe ronde.
- **Éclairage d’origine** baisse la lumière de la photo sur le sujet, pour que vos lampes le modèlent davantage.

## Masques et corrections

- **Une barre au bas de la photo** réunit les outils de masque ou de correction et leurs réglages. Elle s’efface pendant un trait, et se déplace par sa poignée. `⌥⇧⌘T` la cache.
- **Sélection rectangulaire et sélection ovale**, nouveaux outils de masque : un geste suffit pour choisir une zone, la déplacer ou la redimensionner.
- **Contour**, nouvel outil de masque : poussez le bord d’une sélection IA, d’un lasso ou d’un masque au pinceau, ou redessinez-en une partie. Le bord s’accroche aux contours de la photo.
- **Tablette graphique** : la pression du stylet règle la taille ou l’opacité, pour les masques comme pour les corrections, et le bout gomme efface. Vos choix sont dans **Réglages > Édition > Stylet**.
- **Des miniatures dans la liste des calques** : ce que chaque calque modifie, et son masque en noir et blanc.
- **Pupitre TourBox (Elite et NEO)** : **Raccourcis clavier** installe en un clic une touche par commande, pour les curseurs, le pinceau, le zoom et le tri. Une molette tournée s’annule en une fois.
- Le cercle du pinceau montre sa taille avant le premier trait.
- **Annuler et Rétablir** gardent le pinceau, la gomme ou la sélection en main : vous continuez à peindre après `⌘Z`.

## Trouver un module, retrouver une photo

- **Rechercher un module ou un réglage** : `⌘K` ou la loupe de la barre d’activités. Tapez le début d’un nom, ChromaLux ouvre le module et l’encadre.
- **Retrouver une sélection** : collez la liste de noms ou de numéros reçue d’un client, ou déposez le dossier de JPEG qu’il a choisis. ChromaLux retrouve les photos dans la session et en fait un album. Dans **Fichier ▸ Retrouver une sélection…**.

## Planche contact

- **Planche libre** : posez les photos où vous voulez sur la page, à la taille, à l’angle et dans l’ordre que vous voulez, avec des repères d’alignement. Choisissez **Libre** en haut du panneau.
- **Mettre à jour la planche** enregistre la planche ouverte, et non une copie.

## Fichiers pris en charge

- **DNG déjà dématricés** : le ProRAW d’un iPhone, ou un panorama enregistré en DNG par un autre logiciel, se développe comme un RAW. Les DNG comprimés en JPEG XL ne sont pas pris en charge.
- **FITS en couleur** : un fichier à trois plans s’ouvre en couleur, et ses vignettes suivent vos réglages.
- **Température des DNG** : la valeur affichée en kelvins est plus juste, avec un écart habituel de 50 à 200 K. L’aspect de la photo telle que prise ne change pas.

## Capture connectée

- **Photographiez avec un iPhone ou un iPad branché par câble** : cochez **Photographier avec un iPhone ou un iPad** dans le module **Appareil**. Chaque photo prise avec l’app Appareil photo arrive dans la session en une dizaine de secondes. ChromaLux ne copie que les photos prises pendant la séance et n’efface rien sur l’appareil.
- Une photo peut reprendre le nom d’une photo supprimée ou déplacée, par exemple quand vous remettez le compteur à 1.

## Métadonnées IA

- **LM Studio** peut décrire vos photos, comme Ollama. Le programme peut tourner sur un autre ordinateur de votre réseau : ChromaLux vous le demande avant le premier envoi, puis lui envoie une petite copie de chaque photo, sans son nom. Une adresse sur Internet est refusée.
- **Approuver automatiquement** : une case, décochée au départ, écrit les propositions sans relecture.
- **Décrire les photos à leur arrivée** : cochez **Métadonnées IA** dans **Après l’import** ou dans **Réglages de la prochaine capture**. Les deux cases sont décochées au départ. Un titre, une description ou des mots-clés déjà présents sont conservés.
- L’analyse part de l’aperçu déjà enregistré quand il est à jour, et demande moins de travail à votre Mac.

## Provenance des images

- **À vérifier** : ChromaLux garde désormais, par défaut, une empreinte des photos importées et des captures, pour retrouver l’original à partir d’un JPEG ou d’un recadrage. Le registre est chiffré et reste sur votre Mac. À l’arrivée de vos premières photos, ChromaLux vous invite à créer une clé de signature. Pour ne rien enregistrer, décochez **Signer et créer une empreinte pour chaque nouvelle photo** dans **Réglages > Général**.
- **Un export signé déclare la retouche** : retouche locale, montage, zone retouchée dans une autre application et partie créée par IA, sans vos réglages. Les montages peuvent maintenant être signés.
- La clé de signature s’exporte et s’importe pour signer avec la même clé sur un autre ordinateur.

## Parade et affichage à plusieurs photos

- **Trace lissée** : une case des réglages de la **Parade SCS** allège la trace quand le bruit ou le grain l’épaissit. Les alertes lisent toujours chaque pixel.
- Avec plusieurs photos affichées, le nom, les étoiles et les couleurs au bas de la fenêtre suivent la photo sur laquelle vous cliquez.

## Mises à jour et stabilité

- **Recherche à chaque ouverture** : si vous avez accepté la recherche automatique, ChromaLux cherche une nouvelle version chaque fois que vous l’ouvrez, puis une fois par heure au plus.
- ChromaLux pouvait rester bloqué quand vous le quittiez juste après une mesure de l’assistant DigiTek. C’est corrigé.
- **Importation** : choisir un dossier pouvait bloquer la fenêtre, et la copie ne partait pas, tant que macOS attendait votre accord pour lire une autre carte. C’est corrigé.
- La vignette d’un NEF Nikon « haute efficacité » suit maintenant vos réglages.

---

# ChromaLux 0.9.6.1 beta · 31 December 2026

Your photos, sessions, settings and presets stay in place. The previews of your RAW files are renewed once, in the background, as you open your sessions.

## Live adjustments

- **A sharp picture while you adjust**: the photo keeps its sharpness while you drag a slider, fitted to the window or zoomed in. Clarity, Sharpening, Texture and Structure can be judged during the drag.
- **No jump on release**: the picture shown during the drag matches the one that stays.
- **Smoother when zoomed in**: during a drag, ChromaLux only works on the visible part of the photo.
- **When you reopen a RAW file**, its preview matches the picture ChromaLux works out: the photo no longer changes at your first adjustment.
- **White balance in the Classic look**: the cast is more even. Middle greys no longer take too much color, and light tones follow the chosen temperature better. Slightly tinted greys in your Classic RAW photos look a little more neutral.

## Retouching

- **The Retouch activity** brings together corrections, portrait, clothes, depth of field and Relight, in five tabs under the histogram.
- **Clothes**, a new module in experimental preview: soften folds, even out a color, change it, deepen a black or neutralize a white. Click **Detect clothes** to start.
- **Eyes, lips and teeth**: the iris, the lips and the teeth have their own settings, next to the white of the eye. You can adjust one eye alone.
- **Wrinkles and folds**: two sliders soften the fine lines and creases of the face and keep the grain of the skin. On a portrait analyzed earlier, click **Reanalyze**.
- **Areas that no longer mix**: hair, eyebrows and skin are separate, and the whole forehead is included.
- **Retouch in Photoshop or another editor**, in experimental preview: select an area, open it at full size and in 16 bits, retouch, save. The retouch comes back on a layer, and you can open its document again later. You can delete the background to make the document lighter: its transparent parts show the photo, soft edges included. The button is in **Correction tools**.
- **Generative AI with Photoshop**, in experimental preview: paint a mask, write what you want there, keep working. ChromaLux keeps your tries in the layer. It needs Photoshop and an Adobe account: the masked area and its surroundings are sent to Adobe, and each request uses your credits. With some models, the outline of the area can show.
- **Generative AI with your own ComfyUI**, in experimental preview: the same area can be filled by a model installed on this Mac or on another computer of your network, with no account and no credits. Give its address in **Settings > Generative AI** and click **Test**. The masked area and its surroundings go to the computer you chose, only when you ask. Read the licence of the model before professional work.
- **Match the Photo**: the colours and the position of a picture made this way line up with the photo around it. Clear the box to see the picture as the model gave it.
- **Two places for these layers**: **Below the settings**, so that everything can still change, or **On the graded photo**, to retouch the photo as you developed it, just before the film and the grain. The layer list shows where each one is, and marks those to be redone after a change of settings.
- **Everything in one file**: a ChromaLux package (`.clx`) holds the untouched RAW, its variants, its grading and its retouching, including the pictures from another editor and their working document. You deliver or archive one file, and the retouching can be taken up again on another Mac.

## Relight

- **Light an object**: a bottle, a statue or a toy, with its **Material** (matte, satin or glossy). If the photo shows several, choose them by their thumbnails, one by one or all together.
- **Softbox and strip light** join the round lamp.
- **Original light** lowers the light of the photo on the subject, so that your lamps shape it more.

## Masks and corrections

- **A bar at the bottom of the photo** holds the mask or correction tools and their settings. It steps aside during a stroke, and moves by its handle. `⌥⇧⌘T` hides it.
- **Rectangular and oval selections**, new mask tools: one gesture to choose an area, then move it or resize it.
- **Contour**, a new mask tool: push the edge of an AI selection, a lasso or a brush mask, or draw a part of it again. The edge snaps to the outlines in the photo.
- **Graphics tablet**: pen pressure sets the size or the opacity, for masks and for corrections, and the eraser end erases. Your choices are in **Settings > Editing > Pen**.
- **Thumbnails in the layer list**: what each layer changes, and its mask in black and white.
- **TourBox controller (Elite and NEO)**: **Keyboard Shortcuts** installs one key per command in a click, for the sliders, the brush, the zoom and the culling. One Undo takes back a whole turn of a dial.
- The brush circle shows its size before the first stroke.
- **Undo and Redo** keep the brush, the eraser or the selection in hand: you go on painting after `⌘Z`.

## Find a module, find a photo

- **Find a Module or a Setting**: `⌘K` or the magnifier of the activity bar. Type the start of a name; ChromaLux opens the module and frames it.
- **Find a Selection**: paste the list of names or numbers a client sent you, or drop the folder of JPEG files they chose. ChromaLux finds the photos in the session and makes an album of them. In **File ▸ Find a Selection…**.

## Contact sheet

- **Free board**: place the photos anywhere on the page, at the size, angle and order you want, with alignment guides. Choose **Free** at the top of the panel.
- **Update Board** saves the open board, not a copy.

## Supported files

- **DNG files already demosaiced**: the ProRAW of an iPhone, or a panorama saved as DNG by another application, develops like a RAW file. DNG files compressed with JPEG XL are not supported.
- **FITS in color**: a file with three planes opens in color, and its thumbnails follow your adjustments.
- **Temperature of DNG files**: the value shown in kelvins is more accurate, usually by 50 to 200 K. The photo as shot looks the same.

## Tethered capture

- **Shoot with an iPhone or iPad connected by cable**: check **Shoot with an iPhone or iPad** in the **Camera** module. Each photo taken with the Camera app arrives in the session in about ten seconds. ChromaLux only copies the photos taken during the shoot and deletes nothing on the device.
- A photo can take the name of one you deleted or moved, for instance when you set the counter back to 1.

## AI Metadata

- **LM Studio** can describe your photos, as Ollama does. It can run on another computer of your network: ChromaLux asks you before the first photo goes there, then sends it a small copy of each photo, without its name. An address on the Internet is refused.
- **Approve automatically**: a box, off at first, writes the proposals without review.
- **Describe photos as they come in**: tick **AI Metadata** in **After Import** or in **Next Capture Adjustments**. Both boxes are off at first. A title, a description or keywords already there are kept.
- The analysis starts from the stored preview when it is up to date, and asks less work of your Mac.

## Image provenance

- **Please check**: by default, ChromaLux now keeps a fingerprint of imported photos and captures, to find the original from a JPEG or a crop. The registry is encrypted and stays on your Mac. When your first photos arrive, ChromaLux asks you to create a signing key. Uncheck **Automatically sign and fingerprint new photos** in **Settings > General** if you do not want it.
- **A signed export declares the retouching**: local retouching, montage, an area retouched in another application and a part created with AI, without your settings. Montages can now be signed.
- The signing key can be exported and imported, to sign with the same key on another computer.

## Parade and several photos on screen

- **Smooth trace**: a box in the **SCS Parade** settings lightens the trace when noise or grain thickens it. The alerts still read every pixel.
- With several photos on screen, the name, stars and colors at the bottom of the window follow the photo you click.

## Updates and stability

- **A check each time ChromaLux opens**: if you accepted automatic checks, ChromaLux looks for a new version each time you open it, then at most once an hour.
- ChromaLux could freeze when you quit right after a measurement by the DigiTek assistant. This is fixed.
- **Import**: choosing a folder could freeze the window, and the copy did not start, while macOS was waiting for your permission to read another card. This is fixed.
- The thumbnail of a Nikon High Efficiency NEF now follows your adjustments.
