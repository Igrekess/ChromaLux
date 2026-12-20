# ChromaLux 0.9.5.16 bêta · 20 décembre 2026

Ouvrez **ChromaLux-0.9.5.16.dmg** et installez ChromaLux.

La bêta devient privée : ChromaLux s’ouvre avec un code d’invitation personnel, qui donne accès à toutes les fonctions, Pro compris. C’est aussi la première version qui sait se mettre à jour elle-même : les suivantes s’installeront depuis l’application.

## Votre code d’invitation

Au premier lancement, la fenêtre **Bienvenue dans la bêta de ChromaLux** apparaît avant toute autre. Cliquez sur **Coller** pour coller le code reçu, saisissez l’adresse e-mail à laquelle il a été envoyé, puis cliquez sur **Valider l’invitation** ou appuyez sur Entrée. ChromaLux s’ouvre aussitôt.

- Le code se saisit une fois sur chaque Mac, sans limite de nombre de Mac. Il vous est réservé : ne le communiquez pas.
- Sans code valide, ChromaLux ne s’ouvre pas : **Quitter ChromaLux** ferme la fenêtre.
- Si ChromaLux indique que l’invitation n’est plus valide, demandez un nouveau code.

## Les mises à jour dans l’application

Au deuxième lancement, ChromaLux demande s’il peut rechercher les nouvelles versions automatiquement. Rien n’est recherché sans votre accord, et rien n’est installé sans votre demande.

- **ChromaLux > Rechercher les mises à jour…** lance une recherche tout de suite.
- **Réglages… > Général > Mises à jour** règle la recherche automatique et l’installation en quittant ChromaLux.
- Quand une version est disponible, ses notes s’affichent en français si votre Mac est en français. **Installer et relancer** la télécharge, la vérifie et remplace ChromaLux dans **Applications**. Vos photos, sessions, réglages et préréglages ne sont pas touchés.
- L’installation attend la fin d’un export, d’une capture connectée ou d’un partage avec ChromaLux Live.

## Des modules expérimentaux, signalés dans leur titre

Les modules encore en mise au point portent la mention **(Expérimental)** dans leur titre, à la place d’un bandeau : **Simplex**, **Évaluation de l’exposition**, **Inspiration**, **Masque de netteté**, **Peau du visage**, **Yeux**, **Dents** et **DigiTek**. Leurs résultats et leurs réglages peuvent encore changer.

## Simplex (Expérimental)

Le module **Simplex** fait varier ensemble la densité et l’intensité des couleurs. C’est le même module dans **Look**, sous les **Réglages du look**, et dans **Développer** et **Négatif**, sous **Exposition** : un réglage fait dans l’un se retrouve dans les autres.

- **Équilibre** rend l’image plus dense et plus riche, ou plus légère.
- **Équilibre des ombres** et **Équilibre des hautes lumières** font le même geste sur une seule zone : des ombres denses avec des hautes lumières aériennes, par exemple.
- **Contraste de couleur** écarte les couleurs autour de la couleur dominante de la photo : sous une lumière chaude, le sujet se détache du fond sans que toute l’image devienne orange. Les gris restent neutres et la peau est protégée.
- **Saturation soustractive** calme une palette en gardant ses nuances.
- **Encre des noirs** donne des noirs denses et propres, sans toucher aux tons moyens ni aux couleurs sombres franches.

## Évaluation de l’exposition (Expérimental)

Sous l’**Histogramme**, **Évaluation de l’exposition** dit si un RAW a été bien exposé à la prise de vue, d’après les données du capteur. Une jauge va de −3 à +3 IL ; le verdict et le repère sont verts à moins de 1 IL, orange jusqu’à 2 IL, rouges au-delà. Une hachure signale des hautes lumières écrêtées. Une lampe ou le soleil dans le cadre ne faussent pas la lecture.

**Appliquer** règle l’**Exposition** en une étape d’historique ; rien ne change sans ce clic. En capture connectée, chaque vue qui arrive est évaluée, en tête de l’onglet **Capture**.

## Inspiration (Expérimental)

Dans **Look**, onglet **Inspiration**, ou **Image > Inspiration** : chargez une image source, sélectionnez une série dans le Navigateur et cliquez sur **Inspiration**. Les photos prennent l’esprit de sa lumière et de ses couleurs. Aucun pixel n’est copié : Inspiration écrit des réglages dans **Exposition**, **Balance des blancs**, **Courbes du film**, **Balance des couleurs** et **Éditeur de couleurs**, que vous modifiez ensuite comme les vôtres.

- **Autre image : son look** donne la direction d’une référence ; **Même séance : ses réglages** rattrape une image sur une autre déjà réglée. **Automatique** choisit pour vous.
- **Intensité** va de 0 à 125 %. **Protéger les carnations** garde la peau proche de ce qu’elle était, quelle que soit la carnation.
- **Rétablir** rend aux images les réglages qu’elles avaient avant.

## Masque de netteté (Expérimental)

Le bouton **Masque de netteté** de la barre d’outils, ou `⌘F`, teinte dans le viewer les parties nettes de l’image, en vert par défaut. La couleur, l’opacité et la finesse du masque se règlent dans **Réglages… > Viewer**. Le masque apparaît aussi sur le second écran.

## Pipette de balance des blancs : un point ou une zone

- Cliquez un gris neutre, comme avant, ou tracez un rectangle sur une zone neutre : ChromaLux en fait la moyenne en écartant les reflets et les pixels aberrants. La barre d’état indique combien de pixels ont été écartés.
- La pipette reste active après une mesure, pour essayer un autre endroit. Recliquez sur l’outil, appuyez sur Échap ou choisissez un autre outil pour la relâcher.
- En **Négatif**, la mesure se fait sur l’image positive.

## Le contenu du second écran

**Fenêtre > Contenu du second viewer** propose **Image seule**, **Image et Navigateur** ou **Interface complète**. Le changement est immédiat et le choix est mémorisé. Un bouton du groupe **Vues** de la barre d’outils passe d’un contenu au suivant.

## Outils de correction

Le module **Outils de correction** présente ses cinq outils en icônes : **Correcteur**, **Suppression**, **Tampon**, **Pièce** et **Yeux rouges**.

- Cliquez ou peignez sur la zone à corriger : ChromaLux choisit une source, affiche la correction et relie source et destination par un repère plus lisible. Faites glisser l’un ou l’autre : la correction suit en direct.
- La recherche de source regarde d’abord tout près, puis plus loin, et ne prélève jamais dans une zone protégée. Si elle ne trouve rien, cliquez vous-même la zone à copier.
- Un long tracé reste une seule correction, qui se supprime d’un coup.

## Corrections

- Sur un grand JPEG ou TIFF, la pipette de balance des blancs lit l’image sous le curseur, même juste après un réglage ou une annulation. Si l’image n’est pas encore prête, la barre d’état le dit et la pipette reste armée : cliquez de nouveau.
- Dans l’**Éditeur de couleurs**, la couleur lue par la pipette est juste quand **Équilibre des ombres**, **Équilibre des hautes lumières** ou **Encre des noirs** sont réglés.

---

# ChromaLux 0.9.5.16 beta · 20 December 2026

Open **ChromaLux-0.9.5.16.dmg** and install ChromaLux.

The beta becomes private: ChromaLux opens with a personal invitation code, which gives access to every feature, Pro included. This is also the first release that can update itself: the next ones will install from within the application.

## Your invitation code

At first launch, the **Welcome to the ChromaLux beta** window appears before anything else. Click **Paste** to paste the code you received, type the e-mail address it was sent to, then click **Enter the Invitation** or press Return. ChromaLux opens straight away.

- You enter the code once on each Mac, on as many Macs as you like. It is yours alone: do not pass it on.
- Without a valid code, ChromaLux does not open: **Quit ChromaLux** closes the window.
- If ChromaLux says the invitation is no longer valid, ask for a new code.

## Updates from within the application

At the second launch, ChromaLux asks whether it may check for new versions automatically. Nothing is checked without your consent, and nothing is installed unless you ask.

- **ChromaLux > Check for Updates…** checks straight away.
- **Settings… > General > Updates** sets automatic checking and installing when you quit ChromaLux.
- When a version is available, its notes appear in English or French, following your Mac. **Install and Relaunch** downloads it, verifies it and replaces ChromaLux in **Applications**. Your photos, sessions, settings and presets are not touched.
- Installation waits for an export, a tethered capture or a ChromaLux Live share to finish.

## Experimental modules, marked in their title

Modules still being refined carry **(Experimental)** in their title, instead of a banner: **Simplex**, **Exposure Evaluation**, **Inspiration**, **Focus Mask**, **Face skin**, **Eyes**, **Teeth** and **DigiTek**. Their results and controls may still change.

## Simplex (Experimental)

The **Simplex** module changes density and colour intensity together. It is the same module in **Look**, under **Look controls**, and in **Develop** and **Negative**, under **Exposure**: a setting made in one shows in the others.

- **Equilibrium** makes the image denser and richer, or lighter.
- **Shadow equilibrium** and **Highlight equilibrium** make the same gesture on a single zone: dense shadows with airy highlights, for example.
- **Colour contrast** moves colours apart around the photo’s dominant colour: under warm light, the subject stands out from the background without the whole image turning orange. Greys stay neutral and skin is protected.
- **Subtractive Sat** calms a palette while keeping its nuances.
- **Black ink** gives dense, clean blacks, without touching midtones or deep saturated colours.

## Exposure Evaluation (Experimental)

Under the **Histogram**, **Exposure Evaluation** tells you whether a RAW was well exposed when it was shot, from the sensor data. A gauge runs from −3 to +3 EV; the verdict and the marker are green within 1 EV, orange up to 2 EV, red beyond. Hatching marks clipped highlights. A lamp or the sun in the frame does not skew the reading.

**Apply** sets **Exposure** in a single history step; nothing changes without that click. In tethered capture, every incoming shot is evaluated, at the top of the **Capture** tab.

## Inspiration (Experimental)

In **Look**, **Inspiration** tab, or **Image > Inspiration**: load a source image, select a series in the Browser and click **Inspiration**. The photos take on the spirit of its light and colours. No pixel is copied: Inspiration writes settings into **Exposure**, **White Balance**, **Film Curves**, **Color Balance** and **Color Editor**, which you then edit as your own.

- **Another picture: its look** gives the direction of a reference; **Same shoot: its settings** matches an image to another one already set. **Automatic** chooses for you.
- **Intensity** runs from 0 to 125%. **Protect skin tones** keeps skin close to what it was, whatever the complexion.
- **Restore** gives the images back the settings they had before.

## Focus Mask (Experimental)

The **Focus Mask** button in the toolbar, or `⌘F`, tints the in-focus parts of the image in the viewer, green by default. Set the mask’s colour, opacity and fineness in **Settings… > Viewer**. The mask also shows on the second screen.

## White balance eyedropper: a point or an area

- Click a neutral grey, as before, or draw a rectangle over a neutral area: ChromaLux averages it, leaving out reflections and stray pixels. The status bar says how many pixels were left out.
- The eyedropper stays active after a reading, so you can try another spot. Click the tool again, press Esc or choose another tool to release it.
- In **Negative**, the reading is taken on the positive image.

## What the second screen shows

**Window > Second Viewer Content** offers **Image Only**, **Image and Browser** or **Full Interface**. The switch is immediate and the choice is remembered. A button in the toolbar’s **Views** group moves to the next content.

## Correction tools

The **Correction tools** module shows its five tools as icons: **Healing Brush**, **Remove Tool**, **Clone Stamp**, **Patch Tool** and **Red Eye Tool**.

- Click or paint over the area to correct: ChromaLux picks a source, shows the correction and links source and destination with a clearer marker. Drag either one: the correction follows live.
- The source search looks close by first, then further away, and never samples from a protected area. If it finds nothing, click the area to copy yourself.
- A long stroke stays a single correction, removed in one go.

## Fixes

- On a large JPEG or TIFF, the white balance eyedropper reads the image under the cursor, even right after an adjustment or an undo. If the image is not ready yet, the status bar says so and the eyedropper stays armed: click again.
- In the **Color Editor**, the colour the eyedropper reads is right when **Shadow equilibrium**, **Highlight equilibrium** or **Black ink** are set.
