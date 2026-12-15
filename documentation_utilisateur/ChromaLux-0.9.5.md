# ChromaLux 0.9.5 · bêta privée · 15 décembre 2026

Si vous faites partie de la bêta privée, installez d’abord l’application reçue sur invitation, puis **ChromaLux-Film-Pack-Essentials-0.9.5.clpack**. Le chapitre 3 du guide *Installer ChromaLux* concerne la capture connectée Nikon.

## Dessiner la lumière sur la pellicule

Dans **Simulateur de film → ChromaLux Film → Fuite de lumière**, cliquez sur **Tracer sur l’image**. Tirez un trait du bord du cadre vers le sujet. Les poignées latérales règlent la largeur de chaque côté. Changez de pellicule pour voir comment elle réagit à cette lumière ajoutée avant le développement.

Ajoutez jusqu’à huit fuites par variante avec **+**. Chaque fuite a ses propres réglages. Décochez **Visible** pour en masquer une, ou basculez l’interrupteur du module pour comparer avec la photo sans aucune fuite.

## Retrouver la source d’un JPEG

1. Dans **Réglages → Général → Provenance des images**, créez votre clé. Activez **Signer et créer une empreinte pour chaque nouvelle photo** pour les imports depuis une carte et la capture connectée. L’option est désactivée par défaut. Le RAW reste intact.
2. Déposez le JPEG seul dans **Fichier → Provenance d’une image… → Retrouver la source**. La recherche reste sur ce Mac. Une correspondance exacte identifie un fichier enregistré. Une piste visuelle demande vérification. Une recherche sans résultat ne concerne que le registre consulté.
3. Dans **Gérer le registre…**, sauvegardez le registre chiffré et créez un kit de récupération. Conservez le kit et sa phrase secrète séparément. L’option expérimentale sans vignette allège les nouvelles empreintes et peut rendre certaines copies recadrées plus difficiles à retrouver.

**À la livraison**, cochez séparément **Signer l’export** pour une photo à source unique. Gardez le fichier `.clprov.json` avec la photo et joignez le `.c2pa` s’il est présent. Le nom du signataire est déclaré. Le certificat C2PA local de cette bêta ne bénéficie ni d’une chaîne de confiance publique ni d’un horodatage indépendant.

---

# ChromaLux 0.9.5 · private beta · 15 December 2026

Invited testers should install the private build first, then **ChromaLux-Film-Pack-Essentials-0.9.5.clpack**. Chapter 3 of the French installation guide covers Nikon tethering.

## Draw light on film

Open **Film Simulator → ChromaLux Film → Light leak** and click **Draw on image**. Drag from the frame edge toward the subject. Set each side’s width with its handle. Change stocks to see how the film responds to the added light before development.

Use **+** to add up to eight independent leaks per variant. Uncheck **Visible** to hide one, or switch off the module to compare the photo without any leaks.

## Find the source of a JPEG

1. Create your key under **Settings → General → Image provenance**. Enable **Automatically sign and fingerprint new photos** for card imports and tethered capture. This option is off by default. The RAW stays untouched.
2. Drop the JPEG alone into **File → Image provenance… → Find the source**. The search runs on this Mac. An exact match identifies a registered file. Review visual candidates individually. A negative result applies only to the registry searched.
3. Open **Manage registry…** to back up the encrypted registry and create a recovery kit. Store the kit and passphrase separately. The experimental thumbnail-free option makes new fingerprints smaller and may make some cropped copies harder to find.

**For delivery**, select **Sign export** separately for single-source photos. Keep the `.clprov.json` file with the photo and include the `.c2pa` file when present. The signer provides their own name. The local C2PA certificate in this beta has no publicly trusted certificate chain or independent timestamp.
