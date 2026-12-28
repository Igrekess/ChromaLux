# ChromaLux 0.9.6.0 bêta · 28 décembre 2026

Cette version s’installe depuis ChromaLux : arrêtez le partage **ChromaLux Live** s’il est en cours, choisissez **ChromaLux > Rechercher les mises à jour…**, puis **Installer et relancer**. Vos photos, sessions, réglages et préréglages restent en place. Le rendu de certaines photos déjà réglées change : les sections ci-dessous disent lesquelles vérifier avant de les réexporter.

Pour une première installation, ouvrez **ChromaLux-0.9.6.0.dmg** et installez ChromaLux.

## Rendu de départ des RAW

- **Deux rendus au choix** : **Linéaire** montre la lumière du capteur sans courbe, pour construire vous-même le contraste. **Classique**, nouveau, donne une photo déjà prête à montrer : tons moyens plus clairs, noirs plus denses, couleurs un peu plus présentes. Il est le même pour tous les boîtiers.
- **Au premier lancement**, ChromaLux montre la même photo dans les deux rendus et vous demande lequel appliquer à vos nouveaux RAW. Vous pouvez en changer dans **Réglages > Édition**, ou photo par photo avec **Rendu RAW**. **Intensité Classique** dose l’écart entre les deux.
- **Naturel et Contrasté disparaissent.** Vos photos en Naturel, le rendu de départ des versions précédentes, passent en **Linéaire**, et celles en Contrasté passent en **Classique**. Leurs réglages restent, mais leur aspect change : vérifiez une photo déjà livrée avant de la réexporter.

## Photos RAW

- **Des gris et des ciels plus propres** : les larges taches de couleur que l’on voyait sur un mur, un ciel ou un fond gris, surtout en éclaircissant la photo ou à haute sensibilité, sont retirées dès l’ouverture. Les curseurs de réduction du bruit restent à 0.
- **Des détails plus fins** : les bords fins et les textures serrées (tissu, briques, branches) sont plus précis, sans le crénelage qui s’y voyait par endroits.
- **Franges de couleur de l’objectif** : le liseré rouge, vert ou violet des contours, plus fort vers les bords de la photo, est mesuré sur chaque photo et retiré dès l’ouverture. L’objectif n’a plus besoin d’être reconnu. Dans **Correction optique**, la case **Aberration chromatique** le désactive.
- **Fujifilm X-Trans, contours plus neutres** : les traits fins et les bords noirs et blancs montrent moins de teintes vertes ou magenta à 100 %.
- **Points lumineux isolés** : les photosites qui restent allumés, fréquents en moyen format et en pose longue, sont corrigés automatiquement.
- **Exports plus rapides**, surtout avec les capteurs X-Trans de Fujifilm.
- **Netteté des variantes** : quand une photo RAW a plusieurs variantes, celles dont vous n’aviez pas réglé la netteté pouvaient s’afficher et s’exporter sans la netteté par défaut ; c’est corrigé, et si vous avez livré plusieurs variantes d’une même photo, vérifiez-les et réexportez celles qui paraissent trop douces.
- **Sensor Mono** : une photo Fujifilm X-Trans, ou un négatif, qui avait reçu ce réglage de noir et blanc d’une autre photo ou d’un style ne s’exportait pas ; c’est corrigé.
- **Netteté des paquets ChromaLux** (.clx et .clxp) : un paquet créé à partir d’une photo RAW garde maintenant la netteté par défaut de toutes ses variantes. Dans un paquet créé avant cette version, la **Quantité** de la netteté peut être restée à 0 : vérifiez-la, et remontez-la si la photo paraît trop douce.
- **Un seul réglage de netteté copié**, le Rayon par exemple, vers des photos RAW qui ne sont pas ouvertes ne remet plus leur Quantité à 0. Un style ou un préréglage de l’outil Détail enregistré avec la netteté par défaut la conserve aussi, y compris dans les **Réglages de la prochaine capture**.
- **Vos photos déjà réglées** gardent leurs réglages, mais leurs détails changent légèrement à 100 %. Les tons très clairs et les lumières colorées changent aussi, à toutes les tailles : voir ci-dessous.
- **Nouveaux formats RAW** : Olympus et OM System (ORF), Pentax (PEF), Hasselblad (3FR et FFF), Leica (RWL), Nikon Coolpix (NRW) et anciens Panasonic et Leica (RAW).
- **Couleurs d’appareils récents** : les photos des Nikon Z5 II, Z50 II et P1100, Fujifilm X-E5 et GFX100RF, OM System OM-3, Canon PowerShot V1, Panasonic TZ95D et de trois caméras Phase One s’ouvraient ternes ; elles ont maintenant leurs couleurs.
- **Dos Phase One et Leaf Credo** : certains fichiers s’ouvraient trop sombres, d’un diaphragme et parfois plus, car ChromaLux ignorait une partie de l’ISO choisi. Il en tient compte dès l’ouverture. La case **Compensation du boîtier** le montre et permet de l’enlever.
- **Appareils noir et blanc** : les photos des Leica M Monochrom et du Pentax K-3 III Monochrome s’ouvraient vertes ; elles sont en gris neutre.
- **Ouverture plus rapide des RAW** : les fichiers Nikon, Sony, Canon CR3 et CR2, Fujifilm, Phase One, Hasselblad, Olympus, OM System, Panasonic, Leica, Pentax et Ricoh se lisent plus vite, surtout quand ils sont compressés sans perte.
- **Nikon compressés** : de petits points sombres pouvaient apparaître dans les zones brûlées de certains fichiers. C’est corrigé.
- **Trait blanc au bord droit ou bas** : certaines photos RAW en montraient un d’un pixel dans leur aperçu et leur Fast JPEG, ou à l’écran quand le recadrage touchait ce bord. Il disparaît.
- **Masques peints, sélections IA et lasso** : ils restent sur le sujet quand vous recadrez, redressez, retournez ou pivotez la photo, ou corrigez sa perspective. Un recadrage fait après le masque le décalait, et **Cheveux, peau, vêtements IA** ou le lasso tombaient à côté sur une photo déjà recadrée. Vos masques existants s’affichent comme avant : si l’un d’eux est décalé, refaites-le.
- **Voile rouge des masques peints** : sur une photo recadrée, il s’affichait à côté du masque réel. Il le recouvre exactement.
- **Composite haute résolution du Panasonic S1R II** : le fichier de 177 mégapixels s’ouvre.
- **RAW que ChromaLux ne sait pas encore développer**, comme les petits RAW de Nikon et de Canon : vous voyez l’aperçu de l’appareil, et un message vous le dit au lieu d’un export en échec sans explication.

## Lumières et couleurs vives

- **Fenêtres, nuages et fronts au soleil** : dans une photo RAW, les tons très clairs perdent leur couleur peu à peu à l’approche du blanc, sans la bande bleue ou rose qui pouvait s’y dessiner.
- **Noir et blanc** : les fenêtres, les nuages et les lampes gardent leur modelé et montent jusqu’au blanc. Dans une photo RAW, ils s’arrêtaient à un gris clair uni.
- **Lumières bleues** (LED, enseignes, projecteurs de scène) : elles éclairent la photo au lieu de l’assombrir. Un objet d’un bleu très profond, ou un ciel de crépuscule dans une photo équilibrée sur des lampes, peut aussi s’éclaircir un peu.
- **Lumières rouges, roses et orange** : plus d’aplat à bord net au milieu d’une lampe ou d’une enseigne, ni de fin trait blanc dans une lampe rose ou magenta, à l’écran comme dans les exports et les tirages.
- **Lampes colorées surexposées, capteurs X-Trans** : elles gardent leur couleur jusqu’au blanc, sans trou vert ni plaque grise, même quand vous baissez l’exposition. Un ciel ou une peau surexposés retrouvent aussi mieux leur couleur.
- **Photos JPEG, PNG et TIFF** : une image que vous n’avez pas réglée garde exactement ses tons et ses couleurs, à l’écran comme à l’export, tant que l’espace de sortie peut les contenir. ChromaLux éclaircissait un peu ses tons clairs et retouchait ses couleurs les plus vives.
- **Éclaircir un JPEG, un PNG ou un TIFF** : quand vous montez l’exposition, les nuages et les autres tons clairs gardent leur modelé au lieu de devenir tout blancs.
- **Compression du gamut** : le choix « Historique » disparaît des Réglages et des recettes d’export, car il donne maintenant la même image que « Perceptuel (SCS v1) ». Vos réglages et vos recettes restent valables.
- **Vos photos déjà réglées**, RAW comme JPEG, PNG et TIFF, gardent leurs réglages, mais leurs tons les plus clairs et leurs couleurs les plus vives changent. La différence se voit surtout sur les lampes, les enseignes et les fenêtres surexposées, et sur les ciels clairs d’un JPEG que vous aviez éclairci. Avant de réexporter une photo déjà livrée où une lumière forte ou une couleur très vive est visible, vérifiez-la.

## Réglages de couleur

- **Des réglages qui agissent comme l’œil voit** : un même geste donne le même effet sur toutes les teintes, et sur toutes les peaux, claires ou foncées.
- **Vibrance** se voit enfin : elle renforce ou atténue les couleurs discrètes à force égale, quelle que soit leur teinte. Une photo où elle est déjà réglée paraîtra plus colorée, ou plus terne avec une valeur négative.
- **Curseurs de couleur du noir et blanc** : ils agissent comme un filtre devant l’objectif. Un geste moyen ne vide plus un visage, un ciel ou un feuillage, qui tombaient au noir.
- **Teinte et rotation des couleurs** : un angle donne le même écart pour toutes les couleurs, sans les rendre plus vives ni plus ternes.
- **Roues de couleur** : la force est la même tout autour de la roue. Le rouge est un peu moins fort qu’avant, le cyan nettement plus.
- **Masques et sélections par couleur** : ils prennent autant de couleurs voisines d’un côté que de l’autre, et la pipette retient la couleur que vous cliquez.
- **Protection de la peau** : elle retient les peaux avant le feuillage.
- **Vos photos déjà réglées** avec ces outils changent d’aspect. Une photo en noir et blanc, une rotation de teinte ou une Vibrance forte sont à vérifier avant de réexporter.

## Paquets ChromaLux

- **Emballer en paquet** relit le paquet avant de mettre la photo à la Corbeille : il doit contenir vos derniers réglages, ceux que vous changez pendant l’emballage compris. Si ce n’est pas le cas, la photo reste à sa place et ChromaLux vous le dit.
- **Emballer deux photos de même nom** ne remplace plus un paquet ni un fichier déjà présent dans le dossier. Quand une photo RAW et un JPEG partagent leurs métadonnées, celles du RAW restent avec lui.
- **Déballer le paquet** rend la photo avec ses derniers réglages, sa note et ses métadonnées. Le paquet ne part à la Corbeille qu’après vérification des fichiers.
- **Déballer un paquet tout juste ouvert** ne laisse plus le paquet à côté de la photo.
- **Plusieurs paquets sélectionnés** : coller des réglages, appliquer un style, recadrer ou faire pivoter modifie chacun d’eux. ChromaLux annonçait une réussite, mais les paquets ne changeaient pas. Si vous l’avez fait avec une version précédente, vérifiez ces paquets et recommencez au besoin.
- **Exporter un paquet à plusieurs variantes** donne la variante que vous avez choisie, et un fichier pour chacune. C’était toujours la variante active : si vous avez livré plusieurs variantes d’un même paquet, vérifiez-les.
- **Supprimer une variante** d’un paquet n’envoie plus le paquet entier à la corbeille de la session.
- **Sans dossier de sortie**, un paquet s’exporte dans le dossier où il se trouve. De même, **Créer un paquet** à partir d’un paquet place le nouveau à côté du premier.
- **Les étiquettes de couleur et les tags du Finder** d’un paquet restent en place quand vous changez ses réglages. Ils suivent aussi la photo quand vous l’emballez et quand vous la déballez.
- **Copier les métadonnées** d’un paquet affiché copie bien les siennes. La copie était vide, et la coller effaçait celles des autres photos : si vous l’avez fait avec une version précédente, vérifiez toutes les métadonnées de ces photos : titre, description, mots-clés, copyright, crédits…
- **Exporter un paquet** en JPEG, TIFF ou PNG, ou **Créer un paquet** à partir d’un paquet, garde son titre, ses mots-clés, ses crédits et sa note : ils manquaient dans les fichiers obtenus.
- **La note, les étiquettes et les mots-clés d’un paquet** s’affichent dès que vous l’emballez, et aussi quand vous le recevez seul, sans son fichier .xmp. Ils n’apparaissaient pas, et la note ou l’étiquette que vous donniez alors pouvait les effacer.
- **Le nom et les albums de la photo** sont conservés : une photo dont le nom contient un espace ou un accent ressortait du paquet sous le nom « original », et une photo emballée quittait ses albums.
- **Renommer, déplacer ou copier un paquet** juste après l’avoir réglé emporte vos derniers réglages : ils pouvaient rester en arrière.
- **Ouvrir plusieurs paquets coup sur coup** : l’un d’eux pouvait perdre les fichiers qui servent à le régler, et ses réglages ne s’enregistraient plus jusqu’à sa prochaine ouverture.
- **Un paquet modifié sur un autre Mac pendant que vous le réglez** garde les réglages de l’autre Mac. L’exporter ou lui ajouter une variante pouvait les remplacer par les vôtres, sans rien dire. ChromaLux vous prévient, et garde les vôtres à part sur ce Mac. Déballer le paquet ne les efface plus.
- **Un paquet sur un disque en lecture seule** s’ouvre sans message d’erreur tant que vous ne changez pas ses réglages.
- **Quitter juste après avoir réglé plusieurs paquets** affiche la progression de leur enregistrement. Si l’un d’eux ne peut pas être enregistré, ChromaLux vous le dit avant de se fermer. Vos réglages restent sur le Mac, et ChromaLux essaie de nouveau à l’ouverture suivante.
- **Relancer ChromaLux**, dans les Réglages, relance bien l’application quand vos derniers réglages sont encore en cours d’enregistrement : elle se fermait sans se rouvrir.

## Profondeur de champ

- **Un flou plus proche d’un objectif** : il est calculé dans la lumière de la scène, avant vos réglages. Les petites lumières floues donnent des disques nets et réguliers.
- **Le module n’est plus en cours de mise au point** : la mention **Work In Progress** disparaît de son titre.
- **Franges colorées**, nouveau réglage, à 0 par défaut : borde les lumières floues de vert derrière la mise au point et de magenta devant. Les signatures Helios, Vintage et Anamorphique en ajoutent un peu.
- **Repères de distance** : quand la profondeur d’un objet est mal estimée, tirez un point sur lui pour lui donner la distance d’un autre. Trois curseurs éloignent ou rapprochent les plans proche, milieu et lointain. L’icône **Repères** est sous l’aperçu, à droite de **Zone de netteté**.
- **Intensité** remplace l’ouverture f/ : c’est la taille du flou, de 6 à 100.
- **L’image suit les réglages** du panneau, avant et après l’application.
- **Appliquer le flou** rend la main aussitôt. La carte de profondeur détaillée se calcule ensuite, et l’export l’attend.
- **Export plus rapide** des photos qui portent ce flou.
- L’**opacité** du calque dose ce flou sans en changer le caractère : les petites lumières gardent leurs disques nets.
- **Un nouveau calque Relight SCS** se place juste sous la Profondeur de champ : sa lumière devient floue avec la photo. Vous pouvez le déplacer dans le panneau **Calques**.
- **Bords des photos verticales, carrées ou très larges** : une bande étroite, le long d’un bord, pouvait être prise pour un premier plan et recevoir un flou faux. Une photo qui n’a encore ni calque ni masque de profondeur n’a plus ce défaut. Les autres gardent leur carte de profondeur : pour enlever la bande, supprimez d’abord les calques et les masques de profondeur enregistrés sur cette photo, puis créez un nouveau calque.
- **Un pinceau, un réglage masqué ou un Relight placé sous la Profondeur de champ** devient flou avec la photo, au lieu de garder un bord net.
- **Vos calques existants** : leur rendu change un peu. Sur une photo recadrée, le flou paraît plus fort, car il ne dépend plus du recadrage. Avant de réexporter une photo déjà livrée, vérifiez ce calque et baissez son intensité si besoin.
- **Avec un masque, ou dans un autre mode que Normal**, sur une photo dont la distorsion de l’objectif est corrigée : le flou suit la photo jusqu’aux coins, au lieu de se décaler à côté du sujet. Ces calques changent légèrement.
- **Une photo enregistrée avec cette version, puis ouverte dans une version antérieure** : le flou s’affiche, sans la correction des repères de distance ni les **Franges colorées**, qui restent enregistrées.

## Relight SCS

- **Lampe de studio**, une nouvelle source que vous placez autour du sujet : angle, hauteur, distance, taille, température. Elle porte des ombres et des reflets sur la personne et tient compte de la lumière déjà présente dans la photo. Un nouveau calque commence par elle ; **Modelage**, **Éclairage diffus** et **Contre-jour** restent disponibles.
- **Cinq zones à cocher** : visage, cheveux, peau, vêtements et objets, au lieu d’une seule zone à la fois.
- **Couleurs fidèles à toutes les peaux** : une lumière colorée se mélange à celle de la photo comme le ferait une gélatine, avec la lampe de studio comme avec les pinceaux.
- **Cheveux, barbes et contours** : le fond vu entre les mèches ne s’éclaire plus, et le liseré sur les bords est bien plus discret. Dans les cheveux fins, la lumière s’efface avec les mèches au lieu de s’arrêter net.
- **Panneau plus compact** : l’aperçu reste visible pendant que vous réglez, chaque curseur tient sur une ligne, et trois rubriques se replient, **Lampe**, **Couleur** et **Contour et masque**.
- **L’image suit les réglages** du panneau dès que le calque existe, et **Appliquer** n’attend plus de carte détaillée.
- **Photo dont l’objectif est corrigé** : la lumière reste sur le sujet jusqu’aux bords de l’image. Elle se décalait un peu avec la correction de distorsion.
- **Le module n’est plus expérimental** : la mention **Préversion expérimentale** disparaît de son titre.
- **Vos calques existants** gardent leurs sources, leurs réglages et leurs masques corrigés, mais **leur rendu change** : la photo est analysée de nouveau à l’ouverture, en quelques secondes. Certaines parties peuvent être plus claires, plus sombres ou plus modelées. Avant de réexporter une photo déjà livrée, vérifiez son calque Relight SCS.
- **Retour à une version antérieure** : une photo dont le calque Relight SCS a été enregistré avec cette version ne peut pas y être exportée, et son aperçu manque. Le calque est conservé : la photo s’exporte de nouveau ici, sans rien refaire.

## Vignettage

- **Nouveau vignettage** : une perte de lumière progressive, sans transition visible, qui suit le recadrage. Vous la centrez à la main dans l’image, ou sur le sujet.
- **Vos vignettages existants** ne changent pas. Dans le module, **Utiliser le nouveau vignettage** les fait passer au nouveau.

## Calques

- **Les sélections IA disent ce qu’elles sélectionnent** : **Personne entière IA**, **Cheveux, peau, vêtements IA** (l’ancien Pinceau de sélection IA), **Objet IA** et **Arrière-plan IA** sont réunies dans le menu Masquage.
- **Objet IA fonctionne sans rien installer** : cliquez sur une fleur, une voiture ou un produit, ChromaLux sélectionne l’objet s’il se détache du décor. Il fallait jusqu’ici télécharger un modèle.
- **Voir la sélection avant de cliquer** : avec **Personne entière IA**, **Objet IA** et **Arrière-plan IA**, la zone que le clic prendrait se teinte en bleu sous le pointeur, et ce qui est déjà sélectionné en orangé.
- **Calques que ChromaLux ne peut pas lire**, parce qu’ils viennent d’une version plus récente ou d’un module absent : ils restent enregistrés avec la photo, et le panneau **Calques** le dit. Ils pouvaient être effacés, parfois dès l’ouverture de la photo. En attendant de pouvoir les lire, ChromaLux n’ajoute pas de calque de réglage à cette photo et refuse de l’exporter ou de l’imprimer sans eux. Le panneau **Calques** propose de les supprimer, et **Annuler** les restaure.
- **Nouvelle variante** donne une variante sans calque : créée depuis une seule photo, elle reprenait ceux de la variante quittée.
- **Supprimer à la fois une variante et une autre photo** affichée à côté retire bien les deux : la photo pouvait rester, sans aucun message.
- **Annuler une commande donnée à plusieurs photos** rend aussi à la photo affichée les calques et les masques qu’elle avait avant, et **Rétablir** les change de nouveau : ils restaient comme la commande les avait laissés.
- **Annuler Nouvelle variante sur plusieurs photos RAW** retire toutes les variantes créées en une seule fois, même si vous les avez déjà regardées : la première annulation ne changeait rien, et les suivantes échouaient.

## Curseurs, courbes et roues

- Les curseurs de **saturation**, de **luminosité** et de **densité** retrouvent une piste unie, plus discrète, à la place du dégradé de gris. Les dégradés de couleur (Température, Teinte…) ne changent pas.
- Si la photo change pendant que vous tenez un curseur, une courbe, un niveau ou une roue de couleur (flèche du clavier, photo qui arrive en capture connectée), le réglage reste sur **la photo de départ** : la suite du geste pouvait s’écrire dans la photo suivante.
- De même, si vous changez de variante pendant ce geste, la variante change et **le geste s’arrête là**.
- Un curseur que vous tenez **continue de suivre la souris** si une autre application passe au premier plan : il s’arrêtait, sans enregistrer la suite.
- **Éditeur de nœuds** : un outil **Ton** ajouté agit maintenant aussi fort que celui d’origine, à réglages égaux ; il agissait environ deux fois moins. Une photo qui en contient déjà un change de rendu : vérifiez-la.

## Affichage

- **Tous les onglets de Développer visibles** : la colonne de gauche s’ouvre assez large pour les montrer tous, et l’onglet Relight SCS s’appelle maintenant **Relight**. Une largeur déjà réglée par vous ne change pas.
- **Une grande photo JPEG ou PNG vue en entier** garde la même netteté : certaines zones devenaient un peu plus nettes, puis un peu plus douces, sans arrêt.
- **Résolution des aperçus** : le réglage **Dimension max**, dans **Réglages > Viewer**, donne aussi la taille des aperçus développés enregistrés avec la session et celle des exports **FastJPEG**. À 2 880 pixels, la valeur de départ, rien ne change. Si vous choisissez une taille plus grande, les aperçus sont refaits en arrière-plan ; ils prennent alors plus de temps et de place.
- **Navigateur** : les vignettes des photos JPEG, PNG et TIFF montrent vos réglages.
- **Loupe Focus** : elle retrouve la zone choisie à la main, cherche les visages dans le recadrage et montre le centre d’une photo sans visage. Elle suit l’exposition dès que la main ralentit.

## Histogramme

- **Vectorscope plus lisible** : les teintes sont réparties comme l’œil les perçoit, avec six couleurs nommées sur le cercle et, pour chacune, la limite de l’espace de sortie. Une seule ligne sert à toutes les peaux, claires ou foncées. Passez le pointeur sur la photo : la couleur survolée apparaît dans le vectorscope. L’engrenage permet de placer le rouge en haut ou à droite. Quand le calque choisi a un masque, seuls les pixels du masque sont en couleur ; le bouton **Masque** revient à la photo entière.
- **Comparer deux photos** : dans le Browser, clic droit sur une photo, puis **Épingler comme référence**. Le bouton **A** qui apparaît dans l’histogramme, le vectorscope et la parade montre alors ses courbes à côté de celles de la photo affichée (**B|A**) ou superposées (**A+B**). La référence reste en place quand vous changez de photo, ce qui permet d’accorder toute une série.
- **Scopes sous la photo** : **Affichage > Panneaux > Afficher les scopes** (**⌥⌘B**), ou le bouton **Scopes** de la barre d’outils, ouvre le vectorscope et la parade l’un à côté de l’autre sous le viewer. Ils sont masqués au départ, et ChromaLux garde leur taille.
- Avec une photo JPEG, PNG ou TIFF, l’histogramme et les autres instruments de mesure portent sur **l’image entière** : ils n’en montraient parfois qu’une petite partie.
- De même, l’aperçu avant impression et l’image en fausses couleurs que vous exportez montrent toute la photo. **Les tirages et les planches contact** n’étaient pas concernés.
- **Parade** : elle garde une seule échelle, de 0 à 1 (en EV pour Scène).

## Double exposition

- **Deux photos de tailles ou d’orientations différentes** s’assemblent maintenant correctement, en RAW, en JPEG ou les deux : la première donne le cadre, la seconde y est placée entière et centrée, et le DNG a le cadrage de l’aperçu. La fenêtre pouvait s’ouvrir vide.
- **La position, la rotation et l’échelle de B** s’appliquent de la même façon à l’écran et dans le DNG, avec n’importe quel décalage : entre deux RAW de même taille, un décalage de plus d’un pixel restait sans effet. Une paire déjà recalée peut changer d’aspect.
- **Des molettes** règlent la position, la rotation et l’échelle de B : faites-les glisser, ou défiler, et l’image suit. **Maj** ralentit dix fois le réglage, un double-clic le remet à zéro.
- **Les vignettes de A et de B** gardent les proportions des photos : elles étaient écrasées en carré.
- **L’aperçu a la luminosité du DNG** : il était beaucoup plus sombre. Le bouton **Afficher l’image composée** ramène la vue après **Afficher A** ou **Afficher B**.
- **Échanger la référence** échange aussi les noms et les vignettes : **Afficher A** montrait l’autre photo.

## Mire de séance

- **Nouveau module, réservé à ChromaLux Pro** : photographiez une mire de couleurs sous la lumière du plateau, placez ses quatre coins, et ChromaLux en tire la balance des blancs, l’exposition et les couleurs. Appliquez-les aux photos sélectionnées, ou à toutes les captures suivantes du même boîtier.
- Vous pouvez garder plusieurs lumières dans une session et passer de l’une à l’autre. La correction des couleurs n’est proposée que si elle rapproche vraiment la photo de la mire.
- Le module se trouve dans **Calibration** et dans la capture connectée, sous les **Réglages de la prochaine capture**.
- Il est **encore en test**, comme **Caractériser un boîtier** et l’**Éditeur de profils** : leur titre porte la mention **Préversion expérimentale**. Dites-nous ce qu’ils donnent avec votre mire et votre boîtier.

## Caractériser un boîtier

- **Nouveau module, réservé à ChromaLux Pro**, à la place de **Couleur (mire)** dans **Calibration** : photographiez une mire de 24 plages sous chaque lumière que vous utilisez, et ChromaLux vous dit si le profil de votre boîtier convient.
- Quand une correction est utile, il crée un profil corrigé, que vous pouvez choisir par défaut pour ce boîtier. Sinon, il vous dit qu’il n’y a rien à gagner.
- Le module sert surtout aux boîtiers qui n’ont pas de profil ChromaLux dédié, en particulier sous une lumière chaude.

## Brief

- **Rapport PDF redessiné** : la photo, ses zones numérotées et les consignes se lisent ensemble dès la première page, avec un en-tête et des pages numérotées. Le brief général vient en premier, et les références sont présentées côte à côte.
- **Votre logo dans l’en-tête** : choisissez-le une fois dans le module Brief, avec **Logo du PDF** ; il s’imprime sur chaque page.
- **Calques masqués** : les consignes d’un calque masqué n’apparaissent plus dans le PDF, et les numéros correspondent toujours à ceux de la photo.
- **Outil d’annotation resté actif** : il ne garde plus les clics quand vous passez à un autre outil, par exemple pour placer les coins d’une mire ou prendre une mesure.

## Impression

- **Traits de coupe** : dans le module Impression, imprimez des lignes fines aux quatre coins pour couper droit, au bord de la photo ou autour de sa bordure.
- **Bordure** blanche ou noire, en millimètres. L’aperçu, le tirage et l’export montrent la même page.

## Capture connectée

- **La photo s’affiche plus tôt** : pendant que le RAW arrive, la visionneuse montre déjà le JPEG qu’il contient. Quand la capture reprend les réglages de la photo affichée, et qu’elle lui ressemble, ce JPEG prend leurs couleurs.
- **Câble débranché pendant une rafale** : au rebranchement, ChromaLux reçoit les photos que le boîtier a gardées en mémoire. Un boîtier Fujifilm pouvait les perdre à la connexion ou à l’ouverture du Live View. Laissez le boîtier allumé.

## Reprendre une session Capture One

- L’import passe maintenant toujours par un export créé dans l’application **Refractio** : exportez la session ou le catalogue dans Refractio, puis choisissez **Fichier > Importer un export Refractio…**. La commande qui lisait directement une session Capture One est retirée.
- Les sessions déjà importées ne changent pas.

## Vitesse et mémoire

- **Exports plus rapides** en JPEG et en TIFF, en plusieurs espaces couleur à la fois, ainsi que les panoramas et les fusions HDR. Le Mac reste éveillé pendant ces travaux.
- **Noter plusieurs centaines de photos** d’un coup ne bloque plus la fenêtre.
- **ChromaLux s’ouvre plus vite**, et directement sur la dernière photo que vous regardiez : la première photo du dossier s’affichait d’abord.
- **Quand vous relâchez un curseur** sur une photo RAW, l’image définitive arrive plus tôt et en une seule fois.
- **La photo suivante s’affiche plus tôt**, surtout quand vous parcourez vite un dossier de photos RAW.
- **Quand vous vous déplacez dans une photo RAW à 100 %**, l’image se complète presque aussitôt, sans à-coups.
- **Quand vous tirez un curseur à 100 %**, l’image suit bien mieux la main : près de deux fois plus d’images par seconde sur un RAW de 45 mégapixels.
- **Le pinceau de masque** ne marque plus d’arrêt au relâchement, même sur un masque de plusieurs dizaines de traits.
- **Renommer, copier ou déplacer des centaines de photos** prend beaucoup moins de temps, et ChromaLux n’a plus à analyser ces photos une seconde fois.
- **Les JPEG et les TIFF** que vous faites défiler ne sont plus lus qu’une fois.
- **La Loupe Focus** se place sur le visage plus tôt, et sur toutes les photos RAW : certaines n’étaient jamais analysées.
- **Les exports et la Loupe Focus** demandent moins de mémoire, et la mémoire prise par une autre application ne ralentit plus ChromaLux.
- **Quand vous ne touchez à rien**, ChromaLux n’occupe presque plus le processeur, y compris avec les **Fausses couleurs** ou des dizaines de photos sélectionnées : le Mac chauffe moins et sa batterie dure plus longtemps.
- **ChromaLux Live** : sur l’iPad, la grille s’affiche plus vite, et un zoom à 100 % n’attend plus la préparation des photos que personne ne regarde. Les images envoyées pour ce zoom pèsent environ deux fois moins : elles arrivent plus vite en Wi-Fi.
- **Profondeur, Profondeur de champ et Relight SCS** sont prêts plus tôt : ChromaLux charge le modèle de profondeur en arrière-plan après l’ouverture. La première carte pouvait attendre une vingtaine de secondes après une installation.
- **Exporter une grande sélection** ne bloque plus la fenêtre : avec 300 photos, elle pouvait rester figée plusieurs minutes avant le premier fichier.
- **Réglages plus fluides** pendant la mise à jour des aperçus, des analyses et des enregistrements, y compris sur les photos retouchées, pour l’opacité des calques et avec Sync All.
- **Démarrage plus rapide et application plus légère.** Les TIFF compressés et les JPEG s’ouvrent aussi plus vite.
- **Aperçus sur le disque** : dans **Réglages > Viewer**, vous choisissez la place qui leur est réservée. Les vignettes partent en dernier.
- **Mac qui économise l’énergie ou qui chauffe** : ChromaLux ne prépare que les photos visibles, et reprend le reste ensuite.
- **Au premier lancement**, les aperçus enregistrés sont refaits une fois.

## Corrections

- **Première séance** : l’application ne reste plus bloquée sur l’écran d’accueil après la création de la séance.
- **Masque de couleur** : ajouter un masque de couleur dans l’onglet **Local**, ou choisir **Mask 1** dans Balance des couleurs, empêchait l’enregistrement de tous les réglages de la photo jusqu’à sa fermeture. C’est corrigé.
- **Changer les photos sélectionnées** pouvait, dans de rares cas, fermer ChromaLux de façon inattendue. Quitter aussi, pendant le calcul du filtrage d’un tirage.
- **Épreuvage écran** et **Alerte gamut**, dans le module **Impression**, agissent de nouveau sur l’aperçu : cochés, ils ne changeaient rien.
- **L’aperçu avant impression** d’une photo RAW montre la photo développée. Il pouvait garder l’aperçu JPEG de l’appareil ; l’impression, elle, était juste.
- **BdB auto** et **Dominante** sur un JPEG ou un TIFF : la couleur est juste dès que la photo s’ouvre. Elle pouvait garder la moyenne de la photo précédente jusqu’au premier réglage.
- **Exporter un DNG créé par ChromaLux** (HDR, Focus Stack, double exposition) fonctionne de nouveau : l’export échouait avec le message « L’analyse de la source a échoué. ».
- **Exporter une photo retouchée** que vous avez renommée, étiquetée dans le Finder ou copiée fonctionne sans l’ouvrir d’abord : l’export échouait.
- **Deux photos qui échangent leurs noms** gardent chacune leurs réglages quand vous annulez, et leur place dans une planche contact ouverte.
- **Après un import**, avec **Ouvrir la collection** sur **Toujours**, la première photo importée s’affiche. Un dossier déposé sur la fenêtre ouvre lui aussi sa première photo.
- **Plusieurs photos retouchées affichées ensemble**, après avoir été renommées, étiquetées ou copiées, montrent toutes leurs réglages : seule la photo active les montrait.
- **Fausses couleurs** : la carte reste complète quand vous vous déplacez dans une photo RAW agrandie.
- **Points magenta dans la vue entière** : une très petite lumière brûlée, comme un reflet sur une croix dorée, devenait magenta quand un grand RAW était montré en entier. Elle reste blanche, comme à 100 %.
- **Panneaux à jour quand vous changez de photo** : la ligne **Boîtier**, le **Rendu RAW** et le texte de **Correction optique** décrivent toujours la photo active. Ils pouvaient garder ceux de la photo précédente, sans effet sur l’image.
- **Quitter** fonctionne quand la fenêtre Double exposition ou un assemblage HDR ou panorama est ouvert.
- **Planches-contacts** : la page s’agrandit d’une rangée à la fois. Une planche trop grande pour être exportée est refusée avec un message, au lieu de perdre des photos.
- **Planche-contact sans planche ouverte** : quand vous créez la planche depuis la question posée, vos photos s’y ajoutent aussitôt.
- **Aperçu de tirage à 100 %** : il s’ouvre au milieu de la page, et non dans son coin blanc, et garde sa place quand vous changez un réglage.
- **Après un NEF « haute efficacité »**, un JPEG, un TIFF ou un PNG n’affiche plus la ligne « Décodage RAW » de la photo précédente, et ses curseurs de hautes lumières sont de nouveau disponibles.
- **Photo assemblée** : la regarder ne modifie plus ses réglages.
- **Fausses couleurs enregistrées en PNG** : elles se posent sur la photo développée.
- **Macs associés** : deux photos qui échangent leurs noms le font sur les deux Macs.
- **Fichiers « ._ »** des disques externes : ils n’apparaissent plus dans Toutes les images ni dans les albums intelligents.
- **Barre de menus** : elle pouvait rester vide après l’ouverture ou la fermeture d’un module flottant. Elle reste en place.
- **Réglages de la prise suivante en RAW + JPEG** : « Copier depuis la dernière » ne reprenait aucun réglage quand le boîtier envoyait aussi un JPEG. Les réglages du RAW précédent sont repris.
- **Thème clair ou sombre** : changer de thème garde partout des textes lisibles, y compris dans la fenêtre Réglages, et ne bloque plus l’app quand le second viewer est ouvert.
- **Enregistrement pendant une sauvegarde** : dans de rares cas, une note ou un mot-clé donné pendant la sauvegarde de la séance pouvait ne pas être enregistré. C’est corrigé.

## Mises à jour

- **Pour installer cette version-ci**, arrêtez d’abord le partage **ChromaLux Live** s’il est en cours, puis cliquez sur **Installer et relancer**. Les suivantes ne le demanderont plus.
- **Installer et relancer** fonctionne pendant que **ChromaLux Live** partage des images : le partage s’arrête, puis ChromaLux se relance à jour. Le bouton ne faisait rien, et il fallait quitter puis rouvrir ChromaLux.
- Pendant un export ou une capture connectée, une fenêtre dit ce que l’installation attend et propose **Attendre** ou **Installer maintenant**.
- La progression du téléchargement reste de nouveau au-dessus de ChromaLux.
- **Rechercher maintenant…** ferme les Réglages, qui bloquaient la fenêtre de mise à jour.


---

# ChromaLux 0.9.6.0 beta · 28 December 2026

This version installs from ChromaLux: stop **ChromaLux Live** sharing if it is on, choose **ChromaLux > Check for Updates…**, then **Install and Relaunch**. Your photos, sessions, settings and presets stay in place. Some photos you have already adjusted will look different: the sections below say which ones to check before you export them again.

For a first installation, open **ChromaLux-0.9.6.0.dmg** and install ChromaLux.

## Starting render of RAW photos

- **Two renders to choose from**: **Linear** shows the light of the sensor without a curve, so that you build the contrast yourself. **Classic**, new, gives a photo that is ready to show: lighter midtones, denser blacks, slightly richer colors. It is the same for every camera.
- **At first launch**, ChromaLux shows the same photo in both renders and asks which one to apply to your new RAW photos. You can change it in **Settings > Editing**, or photo by photo with **RAW appearance**. **Classic strength** sets how far to go from one to the other.
- **Natural and Punchy are gone.** Your photos in Natural, the starting render of earlier versions, move to **Linear**, and those in Punchy move to **Classic**. Their settings stay, but they look different: check a photo you have already delivered before you export it again.

## RAW photos

- **Cleaner grays and skies**: the large patches of color seen on a wall, a sky or a gray background, mostly when you brightened the photo or at high sensitivity, are removed as soon as the photo opens. The noise reduction sliders stay at 0.
- **Finer detail**: thin edges and tight textures (fabric, bricks, branches) are more precise, without the jagged look they had in places.
- **Color fringes of the lens**: the red, green or purple edge along outlines, stronger towards the borders of the photo, is measured on each photo and removed as soon as it opens. The lens no longer has to be recognized. In **Lens Correction**, the **Chromatic aberration** box turns it off.
- **Fujifilm X-Trans, more neutral edges**: thin lines and black and white edges show less green or magenta tint at 100%.
- **Isolated bright dots**: photosites that stay lit, common with medium format and long exposures, are corrected automatically.
- **Faster exports**, most of all with Fujifilm X-Trans sensors.
- **Sharpness of variants**: when a RAW photo has several variants, those whose sharpening you had not set yourself could be shown and exported without the default sharpening; this is fixed, and if you delivered several variants of the same photo, check them and export again any that look too soft.
- **Sensor Mono**: a Fujifilm X-Trans photo, or a negative, that had received this black-and-white setting from another photo or from a style could not be exported; this is fixed.
- **Sharpness of ChromaLux packages** (.clx and .clxp): a package made from a RAW photo now keeps the default sharpening of all its variants. In a package made before this version, the sharpening **Amount** may have stayed at 0: check it, and raise it if the photo looks too soft.
- **A single sharpening control copied**, the Radius for instance, to RAW photos that are not open no longer sets their Amount back to 0. A style, or a preset of the Detail tool, saved with the default sharpening keeps it too, including in **Next Capture Adjustments**.
- **Photos you have already adjusted** keep their settings, but their fine detail looks slightly different at 100%. Very bright tones and colored lights change too, at every size: see below.
- **New RAW formats**: Olympus and OM System (ORF), Pentax (PEF), Hasselblad (3FR and FFF), Leica (RWL), Nikon Coolpix (NRW), and older Panasonic and Leica cameras (RAW).
- **Colors of recent cameras**: photos from the Nikon Z5 II, Z50 II and P1100, Fujifilm X-E5 and GFX100RF, OM System OM-3, Canon PowerShot V1, Panasonic TZ95D and three Phase One cameras opened with dull colors; they now have their own.
- **Phase One and Leaf Credo backs**: some files opened too dark, by one stop and sometimes more, because ChromaLux ignored part of the ISO you had chosen. It now takes it into account as the photo opens. The **Camera compensation** box shows it and lets you remove it.
- **Black-and-white cameras**: photos from the Leica M Monochrom cameras and the Pentax K-3 III Monochrome opened green; they are now neutral gray.
- **RAW files open faster**: Nikon, Sony, Canon CR3 and CR2, Fujifilm, Phase One, Hasselblad, Olympus, OM System, Panasonic, Leica, Pentax and Ricoh files are read faster, especially with lossless compression.
- **Compressed Nikon files**: small dark dots could appear in the burnt areas of some files. This is fixed.
- **White line on the right or bottom edge**: some RAW photos showed one, a pixel wide, in their preview and Fast JPEG, or on screen when the crop touched that edge. It is gone.
- **Painted masks, AI selections and the lasso**: they stay on the subject when you crop, straighten, mirror or rotate the photo, or correct its perspective. Cropping after the mask shifted it, and **Hair, Skin, Clothes AI** or the lasso landed beside the subject on a photo that was already cropped. Your existing masks look as they did: if one of them is shifted, make it again.
- **Red veil of painted masks**: on a cropped photo it was drawn beside the real mask. It now covers it exactly.
- **High-resolution composite of the Panasonic S1R II**: the 177-megapixel file opens.
- **RAW files that ChromaLux cannot develop yet**, such as the small RAW of Nikon and Canon: you see the camera’s preview and a message says so, instead of an export that fails without a reason.

## Lights and vivid colors

- **Windows, clouds and sunlit foreheads**: in a RAW photo, very bright tones lose their color little by little as they get close to white, without the blue or pink band that could show there.
- **Black and white**: windows, clouds and lamps keep their shape and rise to white. In a RAW photo, they used to stop at a flat light gray.
- **Blue lights** (LEDs, signs, stage lights): they light the photo instead of darkening it. An object of a very deep blue, or a dusk sky in a photo balanced for lamps, can also get a little lighter.
- **Red, pink and orange lights**: no more flat patch with a hard edge in the middle of a lamp or a sign, nor thin white line inside a pink or magenta lamp, on screen, in exports and in prints.
- **Over-exposed colored lamps, X-Trans sensors**: they keep their color up to white, without a green hole or a gray patch, even when you lower the exposure. An over-exposed sky or skin also gets more of its color back.
- **JPEG, PNG and TIFF photos**: an image you have not adjusted keeps its tones and colors exactly, on screen and in exports, as long as the output space can hold them. ChromaLux used to lighten its light tones a little and to alter its most vivid colors.
- **Brightening a JPEG, PNG or TIFF**: when you raise the exposure, clouds and other light tones keep their shape instead of turning plain white.
- **Gamut mapping**: the “Legacy” choice in Settings and “Historical” in export recipes are gone, because they now give the same picture as “Perceptual (SCS v1)”. Your settings and recipes stay valid.
- **Photos you have already adjusted**, RAW as well as JPEG, PNG and TIFF, keep their settings, but their brightest tones and most vivid colors change. The difference shows most on lamps, signs and over-exposed windows, and in the light skies of a JPEG you had brightened. Before you export again a delivered photo that shows a strong light or a very vivid color, check it.

## Color adjustments

- **Adjustments that act the way the eye sees**: the same move has the same effect on every hue, and on every skin, light or dark.
- **Vibrance** now shows: it strengthens or softens quiet colors with equal force, whatever their hue. A photo where it is already set will look more colorful, or duller with a negative value.
- **Color sliders of black and white**: they act like a filter in front of the lens. A moderate move no longer empties a face, a sky or foliage, which used to fall to black.
- **Hue and color rotation**: an angle gives the same shift for every color, without making it more vivid or duller.
- **Color wheels**: the force is the same all around the wheel. Red is a little weaker than before, cyan clearly stronger.
- **Masks and selections by color**: they take as many neighboring colors on one side as on the other, and the eyedropper keeps the color you click.
- **Skin protection**: it holds back skin before foliage.
- **Photos you have already adjusted** with these tools look different. Check a black-and-white photo, a hue rotation or a strong Vibrance before you export again.

## ChromaLux packages

- **Pack as Package** reads the package back before it moves the photo to the Trash: it must hold your latest settings, including those you change while it is being packed. If it does not, the photo stays where it is and ChromaLux tells you.
- **Packing two photos with the same name** no longer replaces a package or a file already in the folder. When a RAW photo and a JPEG share their metadata, those of the RAW stay with it.
- **Unpack Package** gives the photo back with its latest settings, its rating and its metadata. The package goes to the Trash only once the files have been checked.
- **Unpacking a package that has just been opened** no longer leaves the package beside the photo.
- **Several packages selected**: pasting settings, applying a style, cropping or rotating changes each of them. ChromaLux announced a success, but the packages did not change. If you did this with an earlier version, check those packages and do it again if needed.
- **Exporting a package with several variants** gives the variant you chose, and one file for each. It was always the active variant: if you delivered several variants of the same package, check them.
- **Deleting a variant** of a package no longer sends the whole package to the session Trash.
- **Without an output folder**, a package is exported to the folder it is in. Likewise, **Create Package** used on a package puts the new one beside it.
- **The color labels and Finder tags** of a package stay when you change its settings. They also follow the photo when you pack it and when you unpack it.
- **Copy Metadata** used on the package you are viewing copies its own metadata. The copy was empty, and pasting it erased those of the other photos: if you did this with an earlier version, check all the metadata of those photos: title, description, keywords, copyright, credits…
- **Exporting a package** as JPEG, TIFF or PNG, or using **Create Package** on a package, keeps its title, keywords, credits and rating: they were missing from the resulting files.
- **The rating, labels and keywords of a package** show as soon as you pack it, and also when you receive it alone, without its .xmp file. They did not appear, and the rating or label you gave at that point could erase them.
- **The name and the albums of the photo** are kept: a photo with a space or an accent in its name came out of the package as “original”, and a packed photo left its albums.
- **Renaming, moving or copying a package** right after you adjust it takes your latest settings along: they could be left behind.
- **Opening several packages in quick succession**: one of them could lose the files used to edit it, and its settings were no longer saved until it was opened again.
- **A package changed on another Mac while you are adjusting it** keeps the settings of the other Mac. Exporting it or adding a variant could replace them with yours, without a word. ChromaLux tells you, and keeps yours aside on this Mac. Unpacking the package no longer erases them.
- **A package on a read-only disk** opens without an error message as long as you do not change its settings.
- **Quitting right after you adjust several packages** shows the progress of their saving. If one of them cannot be saved, ChromaLux tells you before it closes. Your settings stay on the Mac, and ChromaLux tries again the next time it opens.
- **Relaunch ChromaLux**, in the Settings, does open the application again when your latest settings are still being saved: it closed and did not come back.

## Depth of Field

- **A blur closer to a real lens**: it is computed in the light of the scene, before your adjustments. Small blurred lights become clean, even discs.
- **The module is no longer a work in progress**: **Work In Progress** is gone from its title.
- **Color fringing**, a new control, 0 by default: it edges blurred lights with green behind the focus and magenta in front. The Helios, Vintage and Anamorphic signatures add a little.
- **Distance markers**: when the depth of an object is misjudged, drag a point onto it to give it the distance of another. Three sliders move the near, middle and far planes farther away or closer. The **Markers** icon is under the preview, to the right of **Focus zone**.
- **Intensity** replaces the f-number: it is the size of the blur, from 6 to 100.
- **The picture follows the panel**, before and after you apply.
- **Apply blur** gives control back at once. The detailed depth map is computed afterwards, and an export waits for it.
- **Faster export** of photos that carry this blur.
- The layer’s **opacity** doses the blur without changing its character: small lights keep their clean discs.
- **A new Relight SCS layer** goes right under Depth of Field: its light is blurred with the photo. You can move it in the **Layers** panel.
- **Edges of vertical, square or very wide photos**: a narrow band along one edge could be taken for a foreground and blurred wrongly. A photo without any depth layer or depth mask no longer has this flaw. The others keep their depth map: to remove the band, first delete the depth layers and depth masks saved on that photo, then create a new layer.
- **A brush, a masked adjustment or a Relight placed under the Depth of Field** now blurs with the photo instead of keeping a sharp edge.
- **Your existing layers** look slightly different. On a cropped photo the blur looks stronger, because it no longer depends on the crop. Before you export a delivered photo again, check this layer and lower its intensity if needed.
- **With a mask, or in a mode other than Normal**, on a photo whose lens distortion is corrected: the blur follows the photo up to the corners, instead of sitting beside the subject. These layers look slightly different.
- **A photo saved with this version, then opened in an earlier one**: the blur shows, without the correction of the distance markers or the **Color fringing**, which stay saved.

## Relight SCS

- **Studio light**, a new source you place around the subject: angle, height, distance, size, temperature. It casts shadows and reflections on the person and takes the light already in the photo into account. A new layer starts with it; **Sculpt**, **Diffuse** and **Rim light** are still there.
- **Five areas to tick**: face, hair, skin, clothes and objects, instead of one area at a time.
- **Colors true to every skin**: a colored light blends with the light of the photo as a gel would, with the studio light as with the brushes.
- **Hair, beards and edges**: the background seen between the strands is no longer lit, and the bright line along the edges is much fainter. In fine hair, the light fades with the strands instead of stopping at a sharp edge.
- **A more compact panel**: the preview stays in view while you adjust, each slider takes one line, and three groups fold away, **Lamp**, **Color** and **Contour and mask**.
- **The picture follows the panel** as soon as the layer exists, and **Apply** no longer waits for a detailed map.
- **Photo with a corrected lens**: the light stays on the subject up to the edges of the picture. It used to shift a little with the distortion correction.
- **The module is no longer experimental**: **Experimental Preview** is gone from its title.
- **Your existing layers** keep their sources, their settings and their corrected masks, but **they look different**: the photo is analyzed again when it opens, in a few seconds. Some parts can be lighter, darker or more modeled. Before you export a delivered photo again, check its Relight SCS layer.
- **Going back to an earlier version**: a photo whose Relight SCS layer was saved with this version cannot be exported there, and its preview is missing. The layer is kept: the photo exports again here, with nothing to redo.

## Vignette

- **New vignette**: a gradual loss of light with no visible transition, which follows the crop. You centre it by hand in the picture, or on the subject.
- **Your existing vignettes** do not change. In the module, **Use the new vignette** moves them to the new one.

## Layers

- **AI selections are named after what they select**: **Whole Person AI**, **Hair, Skin, Clothes AI** (the former AI Selection Brush), **Object AI** and **Background AI** sit together in the Masking menu.
- **Object AI works with nothing to install**: click a flower, a car or a product, and ChromaLux selects the object when it stands out from the scene. Until now it needed a downloaded model.
- **See the selection before you click**: with **Whole Person AI**, **Object AI** and **Background AI**, the area a click would take turns blue under the pointer, and what is already selected turns orange.
- **Layers that ChromaLux cannot read**, because they come from a later version or from a missing module: they stay saved with the photo, and the **Layers** panel says so. They could be erased, at times as soon as the photo opened. Until it can read them, ChromaLux adds no adjustment layer to that photo and refuses to export or print it without them. The **Layers** panel offers to delete them, and **Undo** restores them.
- **New Variant** gives a variant without layers: made from a single photo, it took those of the variant you were leaving.
- **Deleting a variant together with another photo** shown beside it removes both: the photo could stay, without any message.
- **Undoing a command given to several photos** also gives the photo on screen the layers and masks it had before, and **Redo** changes them again: they stayed as the command had left them.
- **Undoing New Variant on several RAW photos** removes all the new variants at once, even if you have already looked at them: the first Undo changed nothing, and the next ones failed.

## Sliders, curves and wheels

- The **saturation**, **brightness** and **density** sliders have a plain, quieter track again instead of a grey gradient. The color gradients (Temperature, Tint…) stay as they were.
- If the photo changes while you hold a slider, a curve, a level or a color wheel (arrow key, a tethered shot that arrives), the adjustment stays on **the photo you started with**: the rest of the drag could end up in the next photo.
- Likewise, if you change variant during that drag, the variant changes and **the drag ends there**.
- A slider you hold **keeps following the mouse** if another application comes to the front: it stopped, and the rest of the drag was lost.
- **Node editor**: an added **Tone** tool now acts as strongly as the original one with the same settings; it was about half as strong. A photo that already has one will look different: check it.

## Display

- **Every Develop tab in view**: the left column opens wide enough to show them all, and the Relight SCS tab is now named **Relight**. A width you have already set does not change.
- **A large JPEG or PNG photo seen whole** keeps the same sharpness: some areas kept turning slightly sharper, then slightly softer.
- **Preview resolution**: the **Max dimension** setting, in **Settings > Viewer**, also gives the size of the developed previews saved with the session and that of **FastJPEG** exports. At 2,880 pixels, the starting value, nothing changes. If you choose a larger size, the previews are made again in the background; they then take more time and space.
- **Browser**: the thumbnails of JPEG, PNG and TIFF photos show your adjustments.
- **Focus loupe**: it finds the zone you picked again, looks for faces inside the crop and shows the centre of a photo without a face. It follows the exposure whenever your hand slows down.

## Histogram

- **A clearer vectorscope**: hues are spread the way the eye perceives them, with six named colors on the circle and, for each one, the limit of the output space. A single line serves every skin, light or dark. Move the pointer over the photo: the color under it shows in the vectorscope. The gear lets you put red at the top or at the right. When the selected layer has a mask, only the pixels of the mask are in color; the **Mask** button goes back to the whole photo.
- **Comparing two photos**: in the Browser, right-click a photo, then **Pin as Reference**. The **A** button that appears in the histogram, the vectorscope and the parade then shows its curves beside those of the current photo (**B|A**) or over them (**A+B**). The reference stays in place when you change photo, so you can match a whole series to it.
- **Scopes under the photo**: **View > Panels > Show Scopes** (**⌥⌘B**), or the **Scopes** button in the toolbar, opens the vectorscope and the parade side by side under the viewer. They are hidden at first, and ChromaLux keeps their size.
- With a JPEG, PNG or TIFF photo, the histogram and the other scopes measure **the whole image**: at times they showed only a small part of it.
- Likewise, the print preview and the false color picture you export show the whole photo. **Prints and contact sheets** were not affected.
- **Parade**: it keeps one scale, 0 to 1 (EV for Scene).

## Double exposure

- **Two photos of different sizes or orientations** now combine correctly, RAW, JPEG or both: the first one gives the frame, the second is placed in it whole and centered, and the DNG has the framing of the preview. The window could open empty.
- **The position, rotation and scale of B** apply the same way on screen and in the DNG, with any offset: between two RAWs of the same size, an offset of more than one pixel had no effect. A pair you have already registered may look different.
- **Thumbwheels** set the position, rotation and scale of B: drag them, or scroll over them, and the picture follows. **Shift** makes the setting ten times finer, and a double-click resets it.
- **The thumbnails of A and B** keep the shape of the photos: they were squeezed into a square.
- **The preview is as bright as the DNG**: it used to be much darker. The **Show Composite** button brings the view back after **Show A** or **Show B**.
- **Swap Reference** also swaps the names and thumbnails: **Show A** used to show the other photo.

## Session Chart

- **A new module, reserved for ChromaLux Pro**: photograph a color chart under the light of the set, place its four corners, and ChromaLux reads the white balance, the exposure and the colors from it. Apply them to the selected photos, or to every next capture from the same camera.
- You can keep several lights in a session and switch between them. The color correction is offered only when it really brings the photo closer to the chart.
- The module is in **Calibration** and in tethered capture, below **Next Capture Adjustments**.
- It is **still being tested**, like **Characterize a Camera** and the **Profile Editor**: their titles say **Experimental Preview**. Tell us how they do with your chart and your camera.

## Characterize a Camera

- **A new module, reserved for ChromaLux Pro**, in place of **Colour (chart)** in **Calibration**: photograph a 24-patch chart under each light you work with, and ChromaLux tells you whether your camera’s profile suits it.
- When a correction helps, it creates a corrected profile that you can make this camera’s default. Otherwise, it tells you there is nothing to gain.
- The module is most useful for cameras without a dedicated ChromaLux profile, especially under a warm light.

## Brief

- **Redesigned PDF report**: the photo, its numbered zones and the instructions read together from the first page, with a header and numbered pages. The general brief comes first, and the references sit side by side.
- **Your logo in the header**: choose it once in the Brief module, with **PDF logo**; it is printed on every page.
- **Hidden layers**: the instructions of a hidden layer no longer appear in the PDF, and the numbers always match those on the photo.
- **Annotation tool left active**: it no longer keeps the clicks when you move to another tool, for example to place the corners of a chart or take a measurement.

## Print

- **Crop marks**: in the Print module, print fine lines at the four corners to cut straight, along the picture or around its border.
- **Border**, white or black, in millimetres. The preview, the print and the export show the same page.

## Tethered capture

- **The photo appears sooner**: while the RAW file is arriving, the viewer already shows the JPEG it contains. When the capture takes the settings of the photo on screen, and looks like it, this JPEG takes their colors.
- **Cable pulled during a burst**: once it is plugged back in, ChromaLux receives the photos the camera has kept in memory. A Fujifilm body could lose them on connection or when Live View opened. Leave the camera on.

## Taking over a Capture One session

- The import now always goes through an export created in the **Refractio** application: export the session or catalog in Refractio, then choose **File > Import Refractio Export…**. The command that read a Capture One session directly is gone.
- Sessions you have already imported do not change.

## Speed and memory

- **Faster exports** to JPEG and TIFF, to several color spaces at once, and for panoramas and HDR merges. The Mac stays awake during this work.
- **Rating several hundred photos** at once no longer blocks the window.
- **ChromaLux opens faster**, straight on the last photo you were looking at: the first photo of the folder used to show first.
- **When you release a slider** on a RAW photo, the final picture comes sooner and in one step.
- **The next photo shows sooner**, above all when you go quickly through a folder of RAW photos.
- **When you move around a RAW photo at 100%**, the picture fills in almost at once, without stops and starts.
- **When you drag a slider at 100%**, the picture follows your hand much better: nearly twice as many frames per second on a 45-megapixel RAW.
- **The mask brush** no longer pauses when you release it, even on a mask of several dozen strokes.
- **Renaming, copying or moving hundreds of photos** takes much less time, and ChromaLux no longer has to analyze those photos a second time.
- **JPEG and TIFF photos** you scroll through are now read only once.
- **The Focus Loupe** moves to the face sooner, and on every RAW photo: some were never analyzed.
- **Exports and the Focus Loupe** need less memory, and memory taken by another application no longer slows ChromaLux down.
- **When you are not touching anything**, ChromaLux hardly uses the processor any more, even with **False Color** on or dozens of photos selected: the Mac runs cooler and its battery lasts longer.
- **ChromaLux Live**: on the iPad, the grid shows sooner, and a zoom to 100% no longer waits for the photos nobody is looking at. The images sent for that zoom are about half the size, so they arrive sooner over Wi-Fi.
- **Depth, Depth of Field and Relight SCS** are ready sooner: ChromaLux loads the depth model in the background after it opens. The first map could wait about twenty seconds after an installation.
- **Exporting a large selection** no longer freezes the window: with 300 photos, it could stay frozen for several minutes before the first file.
- **Smoother adjustments** while previews, scopes and saves are updated, including on retouched photos, for the opacity of layers and with Sync All.
- **Faster launch and a smaller application.** Compressed TIFFs and JPEGs also open faster.
- **Previews on disk**: in **Preferences > Viewer**, you choose the space kept for them. Thumbnails go last.
- **A Mac that saves power or runs hot**: ChromaLux prepares only the visible photos, and resumes the others afterwards.
- **At the first launch**, the recorded previews are remade once.

## Fixes

- **First session**: the application no longer stays on its launch screen after the session is created.
- **Color mask**: adding a color mask in the **Local** tab, or choosing **Mask 1** in Color Balance, kept every setting of the photo from being saved until it was closed. This is fixed.
- **Changing the selected photos** could, on rare occasions, close ChromaLux unexpectedly. Quitting could too, while the filtration of a print was being computed.
- **Soft Proof** and **Gamut Warning**, in the **Print** module, act on the preview again: ticking them changed nothing.
- **The print preview** of a RAW photo shows the developed photo. It could keep the camera’s own JPEG preview; the print itself was right.
- **Auto WB** and **Color Cast** on a JPEG or a TIFF: the color is right as soon as the photo opens. It could keep the average of the previous photo until your first adjustment.
- **Exporting a DNG made by ChromaLux** (HDR, Focus Stack, double exposure) works again: the export failed with the message “Export source analysis failed”.
- **Exporting a retouched photo** you renamed, tagged in the Finder or copied works without opening it first: the export used to fail.
- **Two photos that swap names** each keep their own settings when you undo, and their place in an open contact sheet.
- **After an import**, with **Open Collection** set to **Always**, the first imported photo shows. A folder dropped on the window opens its first photo too.
- **Several retouched photos shown together**, after being renamed, tagged or copied, all show their settings: only the active photo did.
- **False Color**: the map stays complete when you move around an enlarged RAW photo.
- **Magenta specks in the whole view**: a very small burnt light, such as a glint on a golden cross, turned magenta when a large RAW was shown whole. It stays white, as at 100%.
- **Panels up to date when you change photo**: the **Camera** line, the **RAW appearance** and the text of **Lens Correction** always describe the active photo. They could keep those of the previous photo, with no effect on the picture.
- **Quitting** works while the Double Exposure window or an HDR or panorama assembly is open.
- **Contact sheets**: the page grows by one row at a time. A sheet too large to export is refused with a message, instead of losing photos.
- **Contact sheet with no open board**: when you create the board from the question, your photos are added to it right away.
- **Print preview at 100%**: it opens on the middle of the page, not on its white corner, and keeps its place when you change a setting.
- **After a high-efficiency NEF**, a JPEG, TIFF or PNG no longer shows the “RAW decoding” line of the previous photo, and its highlight sliders are available again.
- **Assembled photo**: looking at it no longer changes its settings.
- **False colours saved as PNG** lie over the developed photo.
- **Paired Macs**: two photos that exchange their names do so on both Macs.
- **“._” files** of external disks no longer appear in All Images nor in smart albums.
- **Menu bar**: it could stay empty after a floating module was opened or closed. It stays in place.
- **Next capture adjustments in RAW + JPEG**: “Copy from Last” carried nothing over when the camera also sent a JPEG. The adjustments of the previous RAW are carried over.
- **Light and Dark themes**: switching theme keeps every text readable, the Settings window included, and no longer holds the app up when the second viewer is open.
- **Saving during a backup**: in rare cases, a rating or a keyword given while the session was being backed up could fail to be saved. This is fixed.

## Updates

- **To install this version**, first stop **ChromaLux Live** sharing if it is on, then click **Install and Relaunch**. Later versions will not ask for it.
- **Install and Relaunch** works while **ChromaLux Live** is sharing pictures: sharing stops, then ChromaLux relaunches up to date. The button did nothing, and you had to quit and reopen ChromaLux.
- During an export or a tethered session, a window says what the installation is waiting for and offers **Wait** or **Install Now**.
- The download's progress stays above ChromaLux again.
- **Check Now…** closes Settings, which blocked the update window.
