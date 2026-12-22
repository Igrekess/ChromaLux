# ChromaLux 0.9.5.18 bêta · 22 décembre 2026

Cette version s’installe depuis ChromaLux : choisissez **ChromaLux > Rechercher les mises à jour…**, puis **Installer et relancer**. Vos photos, sessions, réglages et préréglages ne sont pas touchés.

Pour une première installation, ouvrez **ChromaLux-0.9.5.18.dmg** et installez ChromaLux.

## Éditeur de couleurs : le mode Cible

Dans l’onglet **Avancé** de l’**Éditeur de couleurs**, une plage peut recevoir la couleur qu’elle doit avoir dans l’image, au lieu d’un décalage. Vous indiquez le résultat voulu, « ce vert-là », et ChromaLux règle lui-même la **Teinte**, la **Saturation** et la **Luminosité** de la plage pour l’atteindre. Les curseurs calculés restent visibles et modifiables.

- Sélectionnez une plage et passez de **Décalage** à **Cible**. L’image ne change pas : la cible part de la couleur que la plage montre déjà.
- Saisissez la couleur voulue en hexadécimal, en RVB (sRGB, Adobe RGB ou Display P3), en CMJN à travers un profil, ou en π/Y du Simplex Color Space. Ou cliquez sur **Prélever la couleur cible**, puis dans le viewer.
- Deux pastilles comparent la cible et la couleur atteinte ; la ligne d’état donne l’écart restant. Après un curseur retouché à la main ou un réglage fait plus loin, **Atteindre** recalcule les curseurs. **Remesurer** relit la couleur de la plage.
- Le mode Cible fonctionne sur un RAW, un JPEG ou un TIFF, pour les plages de l’onglet Avancé. Il n’existe pas pour la ligne Global, les bandes de l’onglet Basique ni une plage masquée par un Ovale ou un Rectangle.
- Une carnation peut aussi être visée. Si la protection des tons chair est active, elle continue de garder la peau : ChromaLux s’arrête au plus près et la ligne d’état propose de couper la protection.
- En série, la copie des réglages, les styles et la synchronisation emportent la cible, pas les curseurs. Chaque image mesure sa propre couleur et règle ses curseurs, même sans être ouverte, et un export attend la fin de ce calcul. Pour une carnation, la cible ne donne que la teinte et la saturation : la peau de chaque personne garde sa luminosité.
- **DigiTek** sait lire et poser une cible, par exemple « mets le sac à #8E643D ». Il dit si la couleur est atteinte et l’écart qui reste.

## Pinceau de sélection IA

Dans le menu **Masquage** de la barre d’outils, le **Pinceau de sélection IA** sélectionne d’un clic une zone de la photo : les cheveux, le visage, la peau du corps, les vêtements ou l’arrière-plan.

- Survolez la photo : la zone apparaît en cyan, sans rien modifier. Cliquez pour la sélectionner. ⌘-clic ajoute une autre zone, ou retire une zone déjà prise. Échap quitte le pinceau en gardant la sélection.
- Chaque partie de peau séparée, un bras ou l’autre, se sélectionne seule.
- La sélection va dans le masque du calque de réglage actif, ou en crée un. Le pinceau et la gomme restent là pour la corriger.
- L’analyse se fait sur votre Mac. Le pinceau fonctionne aussi sur une photo sans visage.

## Lasso magnétique SCS

Dans le menu **Masquage**, le **Lasso magnétique SCS** détoure un sujet en suivant ses bords de couleur et de luminance : entourez-le approximativement, le contour s’accroche au bord. **Aimantation**, **Rayon de recherche** et **Contour progressif** règlent la dernière boucle ; **+ Ajouter** et **− Exclure** complètent la sélection ou y ménagent un trou, et ⌥ suspend l’aimantation. Les boucles vont dans le masque du calque actif, où le pinceau et la gomme restent disponibles.

## Peau, cheveux et vêtements (Préversion expérimentale)

Le module **Peau du visage** devient **Peau, cheveux et vêtements**. Sur un portrait déjà analysé, cliquez sur **Réanalyser** dans **Sélection du visage** pour profiter des nouveaux réglages. Tous partent de zéro.

- **Unifier la peau** gagne **Cou**, qui unifie la peau sous la mâchoire indépendamment de **Quantité**, ainsi que **Atténuer les rougeurs** et **Atténuer les brillances**. À 100, **Texture** garde tout le grain fin de couleur et de lumière.
- **Peau du corps** : **Uniformité de la peau du corps**, et **Accord visage et corps**, qui rapproche le teint du cou et du corps de celui du visage.
- **Cheveux** : **Équilibre des cheveux**, **Reflets des cheveux** et **Couleur des cheveux**.
- **Vêtements** : **Équilibre des vêtements** et **Couleur des vêtements**, qui ne change que les tissus colorés : les blancs et les gris d’un motif gardent leur couleur.
- Les couleurs se choisissent dans un nuancier : elles changent la teinte en gardant la lumière et le détail. **Original** retire la teinte.
- **Imperfections** : les nouvelles corrections prennent le grain dans la zone source et la couleur dans la peau autour du point. Une source plus rouge ou plus pâle déteint moins.
- **Afficher les zones (géométrie)** montre aussi les lèvres, la peau du corps, les cheveux et les vêtements.

## Yeux (Préversion expérimentale)

- **Croissant de lumière** éclaire un arc doux au bas de l’iris. Essayez 30 à 40, puis comparez les deux yeux.
- **Équilibre de l’iris**, de −200 à +200, renforce la couleur et fonce les tons moyens, ou éclaircit et adoucit.
- **Couleur de l’iris** rapproche l’iris de la teinte choisie en gardant sa lumière et ses stries. La pupille est protégée.
- **Vaisseaux** atténue les fins traits rouges du blanc de l’œil, œil par œil. Réglez-le à 100 % de zoom.
- Le contour de l’iris est mieux ajusté sur une nouvelle analyse.

## Lèvres et dents (Préversion expérimentale)

Le module **Dents** devient **Lèvres et dents**. Sa rubrique **Lèvres** règle la couleur et la densité des lèvres sans toucher aux dents.

- **Équilibre** dose la couleur et la lumière, comme pour l’iris. **Couleur des lèvres** change la teinte en gardant la luminosité.
- **Contour progressif** adoucit les bords vers l’intérieur des lèvres : 50 au départ, moins sur des lèvres fines.
- Sur une nouvelle analyse, le masque suit mieux le bord des lèvres et laisse de côté l’ouverture de la bouche et les dents.

## Évaluation de l’exposition (Préversion expérimentale)

La jauge se fait plus discrète à côté de l’image : ses couleurs s’atténuent, et ce sont le repère et le verdict qui portent la lecture, en vert, orange ou rouge comme avant.

## Recadrage Vision

Le **Recadrage IA** s’appelle désormais **Recadrage Vision**. Ses réglages, ses préréglages et les photos déjà recadrées ne changent pas.

## Pipette de balance des blancs

Après une mesure de zone, la barre d’état indique la part de la zone écartée, par exemple « 2 % de la zone ignorée (reflets) », au lieu d’un nombre de pixels.

## Provenance : séries possibles et vues proches

Dans **Fichier > Provenance d’une image… > Retrouver la source**, **Explorer les vues proches** cherche dans votre registre les autres prises voisines de la photo déposée.

- Les résultats se regroupent en **séries possibles** : une série nommée par un mot-clé, par exemple « Série: Rivages » (ou « Series: Rivages », venu de ChromaLux en anglais), ou une rafale possible, prise dans le même dossier en quelques secondes.
- Ces regroupements sont des pistes : seules les fiches individuelles sont signées.
- **Copier le mot-clé de série** copie le nom de la série choisie.

## ChromaLux Archives (Préversion expérimentale)

- ChromaLux se prépare à **ChromaLux Archives**, l’application qui retrouvera vos photos dans toutes vos sessions. Quand Archives le demande, ChromaLux ouvre une photo dans la bonne variante et fabrique les aperçus d’une session après votre accord. Une fois ChromaLux fermé, Archives peut synchroniser titres, notes et mots-clés, hiérarchies comprises.
- Archives n’est pas encore distribuée : rien ne change tant qu’elle n’est pas installée.

## Dépoussiérage SCS des scans de film (Préversion expérimentale)

Dans le module **Outils de correction**, **Dépoussiérage SCS…** repère les poussières, les fibres et les rayures d’un négatif ou d’une diapositive numérisés. Vous vérifiez chaque réparation avant qu’elle ne touche la photo.

- L’analyse lit le scan linéaire natif en pleine résolution, avant l’inversion, le développement et le recadrage, et tient compte des corrections déjà faites. Elle se fait sur votre Mac.
- La fenêtre montre un aperçu de densité du scan, tourné et retourné comme la photo. Il s’ouvre sur le négatif brut, où les poussières se voient le mieux ; **Inverser le scan** (I) l’affiche en positif, sans rien changer à la photo, et le dernier choix est retenu. **Masque** (H) affiche ou masque les contours.
- **Sensibilité** part de 65, qui propose les zones les mieux classées. Augmentez-la pour en voir davantage, sans relancer l’analyse. Les poussières supplémentaires apparaissent en orange ; les cases **Poussière**, **Fibre** et **Rayure** filtrent la liste.
- Les flèches passent d’une zone à l’autre et **Détail** la cadre. Un masque se déplace, change de **Rayon** ou se redessine avec **Retracer** ; **Ajouter** ajoute un défaut oublié, d’un clic ou en traçant le milieu d’une fibre.
- **Aperçu de la réparation** (Espace) calcule la réparation et la compare à l’original. **Accepter** (A) la retient, et la calcule d’abord si besoin ; **Rejeter** (R ou Suppr) écarte une fausse détection, **Défaut réel, réparation à revoir** signale un vrai défaut dont la réparation ne convient pas : il n’entre pas dans le calque.
- Cmd-clic, Maj-clic ou un cadre tracé avec Maj sélectionnent plusieurs zones, Cmd-A toutes celles à vérifier : **Accepter (n)** et **Rejeter (n)** en décident d’un coup.
- **Tout accepter** (⇧A) répare et accepte d’un coup toutes les zones visibles encore à vérifier. Les zones rejetées restent écartées, celles sans source propre restent à vérifier, et vous pouvez encore rejeter une réparation avant de créer le calque.
- Après **Accepter**, **Rejeter** ou les flèches, la zone suivante s’affiche au zoom de la fenêtre : on voit où elle se trouve sur le scan. **Détail** la montre en gros plan.
- **Créer le calque** place les seules réparations acceptées dans un nouveau calque de correction, « Dépoussiérage SCS », de la variante active. Il se masque, se modifie ou se supprime comme les autres, et s’annule en une fois. Fermer la fenêtre sans créer le calque ne change rien à la photo.
- Pour ces réparations, **Détail couleur** monte jusqu’à 100 % afin de garder le grain coloré du film.
- Les résultats peuvent encore évoluer. Vérifiez à 100 % les détails fins de la scène, comme les fils ou les haubans, les bords du film et les zones très claires. Les points peu contrastés restent difficiles à repérer à la sensibilité de départ.

## Relight SCS (Préversion expérimentale)

**Relight SCS** ajoute ou retire de la lumière sur une personne après la prise de vue. Il a son propre onglet dans **Développer**, juste après **Retouche**.

- Jusqu’à six sources de lumière dans un calque, directionnelles, ponctuelles, spots, boîtes à lumière ou bandes, en modelage, en éclairage diffus ou en contre-jour, blanches ou colorées. Chaque source éclaire d’abord toute la silhouette ; tracez-la sur l’aperçu pour la placer.
- **Corriger le masque…** ouvre un éditeur du contour de la zone éclairée : pousser le bord, raccorder un trait, ajouter ou exclure une partie, avec un trait qui s’accroche aux bords de la photo. **Masques auto** rétablit les masques automatiques.
- **Appliquer l’éclairage** crée un calque « Relight SCS », modifiable à tout moment. Le viewer et l’export d’une photo appliquent ce calque.
- Pour suivre les volumes de la personne, Relight SCS s’appuie sur une carte de profondeur de la photo. Le modèle qui l’estime est fourni avec ChromaLux : rien à installer. Tout se calcule sur votre Mac ; vos photos ne le quittent jamais.
- La carte est relative, sans distance en mètres. Elle est calculée une fois, puis figée dans le calque. La première estimation d’une session peut demander quelques secondes, le temps de charger le modèle.
- Relight SCS ne simule ni les ombres portées ni les reflets. Les cheveux fins et les objets minces peuvent recevoir une profondeur fausse : vérifiez-les à 100 %, un masque manuel peut être nécessaire.

## Dématriçage des RAW X-Trans

- Les RAW X-Trans des boîtiers Fujifilm sont maintenant dématricés par **HALO V5** en pleine résolution, à l’affichage comme à l’export : les détails et les contours fins sont rendus plus finement.
- Les photos déjà réglées profitent de ce rendu au prochain affichage. Les fichiers RAW et les réglages enregistrés ne sont pas touchés.
- Pour retrouver le rendu précédent, choisissez **ChromaLux > Réglages…**, onglet **Édition**, et cochez **Utiliser HALO classique** sous **Dématriçage X-Trans**, puis redémarrez ChromaLux.

## Dématriçage plus rapide

En pleine résolution, HALO dématrice plus vite les RAW Bayer et X-Trans, avec exactement les mêmes pixels.

## Outils de correction

- Le **Tampon** choisit mieux sa source et raccorde mieux la lumière près des reflets. Le **Correcteur** et la **Pièce** respectent mieux les bords de couleur.
- **Yeux rouges** prend moins souvent une couleur ambrée pour du rouge.
- Les corrections déjà faites gardent leur rendu.
- L’interrupteur du module **Outils de correction** masque ou réaffiche d’un coup tous les calques de correction, pour comparer avec et sans retouche.

## Corrections

- Dans **Relight SCS**, les hautes lumières brûlées de la peau ne s’affichent plus en pixels cyan dans l’aperçu.
- Dans l’**Éditeur de couleurs**, sur un JPEG ou un TIFF, la pipette mesure la couleur là où l’éditeur la lit, comme sur un RAW : la plage retombe exactement sur la couleur cliquée, et l’anneau de survol s’affiche aussi.
- Après une modification d’un calque de correction, la miniature d’un scan de négatif ne revient plus au négatif non inversé.
- Quand un calque de correction est sélectionné (par exemple celui que crée le dépoussiérage SCS), les réglages de développement restent grisés, et quitter l’activité ramène sur le calque Background. Un réglage ne semble plus perdu au changement d’activité.

---

# ChromaLux 0.9.5.18 beta · 22 December 2026

This version installs from within ChromaLux: choose **ChromaLux > Check for Updates…**, then **Install and Relaunch**. Your photos, sessions, settings and presets are not touched.

For a first installation, open **ChromaLux-0.9.5.18.dmg** and install ChromaLux.

## Color Editor: Target mode

In the **Advanced** tab of the **Color Editor**, a range can take the colour it must have in the image, rather than an offset. You state the result you want, “this green”, and ChromaLux sets the range’s **Hue**, **Saturation** and **Lightness** itself to reach it. The calculated sliders stay visible and can be changed.

- Select a range and switch from **Offset** to **Target**. The image does not change: the target starts from the colour the range already shows.
- Type the colour you want in hexadecimal, in RGB (sRGB, Adobe RGB or Display P3), in CMYK through a profile, or in Simplex Color Space π/Y. Or click **Pick target colour**, then in the viewer.
- Two swatches compare the target and the colour reached; the status line gives the gap left. After a slider changed by hand or a setting made further down, **Reach** calculates the sliders again. **Re-measure** reads the range’s colour again.
- Target mode works on a RAW, a JPEG or a TIFF, for the ranges of the Advanced tab. It is not available for the Global row, the bands of the Basic tab or a range masked by an Oval or a Rectangle.
- A skin tone can be a target too. While skin protection is on, it keeps protecting the skin: ChromaLux stops at the closest colour and the status line suggests turning the protection off.
- Across a series, copying settings, styles and sync carry the target, not the sliders. Each image measures its own colour and sets its own sliders, even without being opened, and an export waits for this calculation. For a skin tone, the target only gives the hue and saturation: each person’s skin keeps its own lightness.
- **DigiTek** can read and set a target, for example “make the bag #8E643D”. It says whether the colour is reached and the gap left.

## AI Selection Brush

In the toolbar’s **Masking** menu, the **AI Selection Brush** selects an area of the photo in one click: the hair, the face, the body skin, the clothing or the background.

- Hover over the photo: the area shows in cyan, without changing anything. Click to select it. Command-click adds another area, or removes one already taken. Esc leaves the brush and keeps the selection.
- Each separate patch of skin, one arm or the other, can be selected on its own.
- The selection goes into the mask of the active adjustment layer, or creates one. The brush and the eraser are still there to correct it.
- The analysis runs on your Mac. The brush also works on a photo without a face.

## SCS Magnetic Lasso

In the **Masking** menu, the **SCS Magnetic Lasso** cuts out a subject by following its colour and luminance edges: circle it roughly, the outline snaps to the edge. **Snapping**, **Search radius** and **Feather** set the last loop; **+ Add** and **− Exclude** extend the selection or leave a hole in it, and Option suspends snapping. The loops go into the mask of the active layer, where the brush and the eraser remain available.

## Skin, hair and clothing (Experimental Preview)

The **Face skin** module becomes **Skin, hair and clothing**. On a portrait analyzed before, click **Reanalyze** in **Face selection** to use the new controls. They all start at zero.

- **Even skin** gains **Neck**, which evens the skin below the jaw independently of **Amount**, along with **Reduce redness** and **Reduce skin shine**. At 100, **Texture** keeps all the fine grain of colour and light.
- **Body skin**: **Body skin uniformity**, and **Match face and body**, which brings the colour of the neck and body closer to the face.
- **Hair**: **Hair Equilibrium**, **Hair highlights** and **Hair colour**.
- **Clothing**: **Clothing Equilibrium** and **Clothing colour**, which changes only coloured fabric: the whites and greys of a print keep their colour.
- Colours are chosen in a colour picker: they change the hue while keeping the light and the detail. **Original** removes the tint.
- **Imperfections**: new corrections take the grain from the source area and the colour from the skin around the spot. A redder or paler source bleeds its tint less.
- **Show regions (geometry)** also shows the lips, the body skin, the hair and the clothing.

## Eyes (Experimental Preview)

- **Light crescent** lights a soft arc at the bottom of the iris. Try 30 to 40, then compare both eyes.
- **Iris Equilibrium**, from −200 to +200, deepens colour and darkens midtones, or lightens and softens.
- **Iris colour** brings the iris towards the chosen hue while keeping its light and its streaks. The pupil is protected.
- **Vessels** fades the fine red lines in the white of the eye, eye by eye. Set it at 100% zoom.
- The iris contour fits better on a new analysis.

## Lips and teeth (Experimental Preview)

The **Teeth** module becomes **Lips and teeth**. Its **Lips** section sets the colour and density of the lips without touching the teeth.

- **Equilibrium** doses colour and light, as for the iris. **Lip colour** changes the hue while keeping the lightness.
- **Feathering** softens the edges towards the inside of the lips: 50 to start with, less on thin lips.
- On a new analysis, the mask follows the edge of the lips more closely and leaves out the mouth opening and the teeth.

## Exposure Evaluation (Experimental Preview)

The gauge is more discreet beside the image: its colours are muted, and the marker and the verdict carry the reading, in green, orange or red as before.

## Vision Crop

**AI Crop** is now called **Vision Crop**. Its settings, its presets and the photos already cropped do not change.

## White balance eyedropper

After an area reading, the status bar gives the share of the area left out, for example “2% of the area ignored (reflections)”, instead of a number of pixels.

## Provenance: possible series and related frames

In **File > Image provenance… > Find the source**, **Explore related frames** looks in your registry for the other shots close to the photo you dropped.

- The results group into **possible series**: a series named by a keyword, for example “Series: Rivages” (or “Série: Rivages”, from ChromaLux in French), or a possible burst, shot in the same folder within a few seconds.
- These groups are leads: only the individual records are signed.
- **Copy series keyword** copies the name of the chosen series.

## ChromaLux Archives (Experimental Preview)

- ChromaLux gets ready for **ChromaLux Archives**, the application that will find your photos across all your sessions. When Archives asks, ChromaLux opens a photo in the right variant and makes a session’s previews once you agree. Once ChromaLux is closed, Archives can synchronise titles, notes and keywords, hierarchies included.
- Archives is not distributed yet: nothing changes until it is installed.

## SCS dust removal for film scans (Experimental Preview)

In the **Correction tools** module, **SCS dust removal…** finds the dust, fibres and scratches of a scanned negative or slide. You check each repair before it touches the photo.

- The analysis reads the native linear scan at full resolution, before inversion, development and cropping, and takes the corrections already made into account. It runs on your Mac.
- The window shows a density preview of the scan, turned and mirrored like the photo. It opens on the raw negative, where dust shows best; **Invert scan** (I) shows it as a positive, without changing the photo, and the last choice is kept. **Mask** (H) shows or hides the outlines.
- **Sensitivity** starts at 65, which offers the best-ranked areas. Raise it to see more, without repeating the analysis. Additional dust spots show in amber; the **Dust**, **Fibre** and **Scratch** boxes filter the list.
- The arrows move from one area to the next and **Detail** frames it. A mask can be moved, given another **Radius** or redrawn with **Redraw**; **Add** adds a missed defect, with a click or by tracing the centre of a fibre.
- **Preview repair** (Space) calculates the repair and compares it with the original. **Accept** (A) keeps it, and calculates it first if needed; **Reject** (R or Delete) dismisses a false detection, **Real defect, repair unsuitable** marks a real defect whose repair does not suit: it does not go on the layer.
- Cmd-click, Shift-click or a frame drawn with Shift selects several areas, Cmd-A every area to review: **Accept (n)** and **Reject (n)** decide them in one go.
- **Accept all** (⇧A) repairs and accepts in one go every visible area still to review. Rejected areas stay dismissed, areas with no clean source stay to review, and you can still reject a repair before creating the layer.
- After **Accept**, **Reject** or the arrows, the next area shows at the window's zoom, so you can see where it sits on the scan. **Detail** shows it close up.
- **Create layer** puts only the accepted repairs on a new correction layer, “SCS dust removal”, of the active variant. It can be hidden, changed or deleted like the others, and undone in one step. Closing the window without creating the layer leaves the photo unchanged.
- For these repairs, **Keep color detail** goes up to 100% to keep the colour grain of the film.
- The results may still change. Check at 100% the fine details of the scene, such as wires or rigging, the film edges and very bright areas. Faint spots remain hard to find at the starting sensitivity.

## Relight SCS (Experimental Preview)

**Relight SCS** adds or removes light on a person after the shot. It has its own tab in **Develop**, right after **Retouch**.

- Up to six light sources in one layer, directional, point, spot, softbox or strip, as sculpting, diffuse or rim light, white or coloured. Each source first lights the whole silhouette; draw it on the preview to place it.
- **Correct mask…** opens an editor of the illuminated area's outline: push the edge, join a stroke, add or exclude a part, with a stroke that snaps to the edges of the photo. **Auto masks** restores the automatic masks.
- **Apply lighting** creates a “Relight SCS” layer, editable at any time. The viewer and the export of a photo apply this layer.
- To follow the person’s volumes, Relight SCS relies on a depth map of the photo. The model that estimates it ships with ChromaLux: there is nothing to install. Everything is computed on your Mac; your photos never leave it.
- The map is relative, with no distance in metres. It is computed once, then frozen into the layer. The first estimate of a session can take a few seconds while the model loads.
- Relight SCS simulates neither cast shadows nor reflections. Fine hair and thin objects can get a wrong depth: check them at 100%; a manual mask may be needed.

## X-Trans RAW demosaicing

- X-Trans RAW files from Fujifilm cameras are now demosaiced by **HALO V5** at full resolution, for viewing and export: fine detail and edges are rendered more finely.
- Photos already edited get this rendering the next time they are displayed. RAW files and saved settings are not touched.
- To go back to the previous rendering, choose **ChromaLux > Settings…**, **Editing** tab, and check **Use classic HALO** under **X-Trans demosaicing**, then restart ChromaLux.

## Faster demosaicing

At full resolution, HALO demosaics Bayer and X-Trans RAW files faster, with exactly the same pixels.

## Correction tools

- The **Clone Stamp** picks its source better and matches the light better near reflections. The **Healing Brush** and the **Patch Tool** respect colour edges better.
- The **Red Eye Tool** less often takes an amber colour for red.
- Corrections already made keep their rendering.
- The power button of the **Correction tools** module hides or shows again every correction layer at once, to compare with and without retouching.

## Fixes

- In **Relight SCS**, burnt-out skin highlights no longer show as cyan pixels in the preview.
- In the **Color Editor**, on a JPEG or a TIFF, the eyedropper measures the colour where the editor reads it, as on a RAW: the range lands exactly on the clicked colour, and the hover ring shows too.
- After a change to a correction layer, the thumbnail of a negative scan no longer goes back to the uninverted negative.
- While a correction layer is selected (such as the one SCS dust removal creates), the development controls stay greyed out, and leaving the activity goes back to the Background layer. An adjustment no longer seems lost when the activity changes.
