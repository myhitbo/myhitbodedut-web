// Hors connexion.
//
// La coquille (code, chaînes, textes, illustrations, livres et biographies : environ 49 Mo gardés, 15 Mo transférés) est
// gardée à l'installation, pour que tout se lise hors connexion. La lecture de la Torah des offices de semaine (26/11) y
// est aussi : 0,66 Mo, 0,16 Mo transférés (data/lecture_torah.json et data/lecture_torah/<livre>.json), lus à la
// demande. La musique ne l'est pas d'office : chaque morceau est gardé la première fois qu'on l'écoute, puis servi
// depuis le téléphone.
//
// Safari lit un morceau par tranches (en-tête Range) et exige qu'on lui
// réponde tranche par tranche (206) : un fichier entier en réponse à une
// tranche ne se lit pas. D'où tranche().

const VERSION = '04067a668213';
const COQUILLE = ["./","app.css","confidentialite.html","data/aeroports.json","data/aeroports_noms.json","data/ben_ish_hai.json","data/bibliotheque.json","data/chizuk.json","data/guide_sujets.json","data/hilloulot.json","data/hilloulot_bios/1.json","data/hilloulot_bios/10.json","data/hilloulot_bios/11.json","data/hilloulot_bios/2.json","data/hilloulot_bios/3.json","data/hilloulot_bios/4.json","data/hilloulot_bios/5.json","data/hilloulot_bios/6.json","data/hilloulot_bios/7.json","data/hilloulot_bios/8.json","data/hilloulot_bios/9.json","data/hilloulot_bios/adar.json","data/hilloulot_bios/adar1.json","data/hilloulot_bios/adar2.json","data/lecture_torah.json","data/lecture_torah/Deuteronomy.json","data/lecture_torah/Exodus.json","data/lecture_torah/Genesis.json","data/lecture_torah/Leviticus.json","data/lecture_torah/Numbers.json","data/livres/chir_hachirim.json","data/livres/guide_hitbodedut.json","data/livres/hichtapkhout.json","data/livres/kokhvei_or.json","data/livres/likoutei_etsot.json","data/livres/likoutei_moharan.json","data/livres/meguilat_esther.json","data/livres/nichmat.json","data/livres/perek_chira.json","data/livres/sefer_hamidot.json","data/livres/table.json","data/livres/tefila_lishlomo.json","data/livres/yalkut_yosef_kitsour.json","data/musique.json","data/siddur_annotations.json","data/siddur_ashkenaz.json","data/siddur_edot.json","data/siddur_sefard.json","data/strings.ar.json","data/strings.en.json","data/strings.es.json","data/strings.fr.json","data/strings.he.json","data/tehilim.json","data/tikkun_haklali.json","data/villes.json","data/yalkut_yosef.json","icones/apple-touch-icon-f-ambre.png","icones/apple-touch-icon-f-bleu.png","icones/apple-touch-icon-f-bordeaux.png","icones/apple-touch-icon-f-turquoise.png","icones/apple-touch-icon-f-vert.png","icones/apple-touch-icon-f-violet.png","icones/apple-touch-icon-m-ambre.png","icones/apple-touch-icon-m-bleu.png","icones/apple-touch-icon-m-bordeaux.png","icones/apple-touch-icon-m-turquoise.png","icones/apple-touch-icon-m-vert.png","icones/apple-touch-icon-m-violet.png","icones/apple-touch-icon.png","icones/ic_chevron.svg","icones/ic_chevron_haut.svg","icones/ic_ciel.svg","icones/ic_ciel_aube.svg","icones/ic_ciel_coucher.svg","icones/ic_ciel_jour.svg","icones/ic_nav_chemin_off.svg","icones/ic_nav_chemin_on.svg","icones/ic_nav_settings_off.svg","icones/ic_nav_texts_off.svg","icones/ic_nav_texts_on.svg","icones/ic_nav_today_off.svg","icones/ic_nav_today_on.svg","icones/icon-192.png","icones/icon-512.png","img/char_dancing.webp","img/char_dancing_joy.webp","img/char_debout.webp","img/char_f_arms_up.webp","img/char_f_back_arms.webp","img/char_f_book_side.webp","img/char_f_dancing.webp","img/char_f_guitar.webp","img/char_f_joy.webp","img/char_f_kneel_reading.webp","img/char_f_offering.webp","img/char_f_pointing.webp","img/char_f_praise.webp","img/char_f_praying.webp","img/char_f_reading.webp","img/char_f_standing_back.webp","img/char_f_tehilim.webp","img/char_f_tehilim_hug.webp","img/char_f_thinking.webp","img/char_f_thumbs_up.webp","img/char_f_walking.webp","img/char_f_welcome.webp","img/char_f_writing.webp","img/char_face.webp","img/char_guitar.webp","img/char_matsa.webp","img/char_offering.webp","img/char_open_arms.webp","img/char_pointing.webp","img/char_praise.webp","img/char_praying.webp","img/char_purim.webp","img/char_shabbat.webp","img/char_standing_back.webp","img/char_tefillin.webp","img/char_tehilim.webp","img/char_thinking.webp","img/char_thumbs_up.webp","img/char_torah.webp","img/char_walking.webp","img/char_welcome.webp","img/char_writing.webp","img/ic_launcher_face.webp","img/ic_launcher_face_f.webp","img/scene_airport.webp","img/scene_hanukkah.webp","img/scene_nature.webp","img/scene_ouverture_tombe.webp","img/scene_sleeping.webp","img/scene_sukkot.webp","js/aeration.js","js/ambiance.js","js/app.js","js/avis.js","js/boussole.js","js/calendrier-juif.js","js/calendrier.js","js/chizuk.js","js/ciel.js","js/coffre.js","js/defilement.js","js/direction.js","js/halakha.js","js/hitbodedut.js","js/i18n.js","js/jour-affiche.js","js/lecture-torah.js","js/magnetisme.js","js/morceaux-perso.js","js/musique.js","js/paliers.js","js/personnage.js","js/regles.js","js/relais.js","js/seance.js","js/siddur-jour.js","js/store.js","js/tefila.js","js/tikkun.js","js/trophees-formes.js","js/trophees.js","js/vol.js","js/yalkut.js","js/zmanim.js","manifest.webmanifest","palettes.css","polices/OFL-DavidLibre.txt","polices/OFL-FrankRuhlLibre.txt","polices/OFL-MiriamLibre.txt","polices/OFL-NotoRashiHebrew.txt","polices/OFL-NotoSerifHebrew.txt","polices/OFL-VarelaRound.txt","polices/david_libre.ttf","polices/david_libre_bold.ttf","polices/frank_ruhl.ttf","polices/hebreu_serif_bold.woff2","polices/hebreu_serif_regular.woff2","polices/miriam_libre.ttf","polices/noto_rashi.ttf","polices/varela_round.ttf","vendor/LICENCES.txt","vendor/kosher-zmanim-0.9.0.min.js"];
// Les morceaux que le site livre (« musique/<id>.m4a », build.mjs).
const MUSIQUE = ["musique/hamelech_basade.m4a","musique/yanuka_nigoun_3.m4a","musique/shpayer_beyond.m4a","musique/shpayer_afilou.m4a","musique/shpayer_kenout.m4a","musique/shpayer_esh_kamanche.m4a","musique/shpayer_hithadshout.m4a","musique/shpayer_pnima.m4a","musique/shpayer_tunnels_end.m4a","musique/shpayer_ki_hine_kahomer.m4a","musique/ianir_mirage.m4a","musique/ianir_al_harega.m4a","musique/ianir_hello.m4a","musique/ianir_baal_shem_tov.m4a","musique/ianir_berditchev.m4a","musique/ianir_kol_bayaar.m4a","musique/ianir_yohanan_hasandlar.m4a","musique/ianir_haleluhu.m4a","musique/ianir_houppa.m4a","musique/ianir_eden_el_salvador.m4a","musique/ianir_hakol_milfanekha.m4a","musique/ianir_kabbalat_chabbat.m4a","musique/ianir_bessarabie.m4a","musique/yanuka_a_part_of_me.m4a","musique/yanuka_anticipation.m4a","musique/yanuka_harping_his_praise.m4a","musique/yanuka_listening_to_the_heart.m4a","musique/yanuka_shlomo_yehuda.m4a","musique/yanuka_shlomo_yehuda_2.m4a","musique/yanuka_the_king_will_return.m4a","musique/yanuka_the_truth_will_rise.m4a","musique/yanuka_yearning.m4a","musique/nigunim_for_neshama_shneor_lerer.m4a","musique/chabad_shabbos_shneor_lerer.m4a","musique/chabad_yamim_noraim_shneor_lerer.m4a","musique/relaxing_chabad_melodies_shneor_lerer.m4a","musique/tzomo_lecho_s_lerer.m4a","musique/vehi_sheamda_s_lerer.m4a","musique/vehi_sheamda_piano_shneor_lerer.m4a","musique/lerer_anim_zemirot.m4a","musique/lerer_ani_maamin.m4a","musique/lerer_nigun_abaal_shem_tov_for_babies.m4a","musique/lerer_acheinu.m4a","musique/lerer_berditchever_nigun.m4a","musique/lerer_keli_ata.m4a","musique/lerer_ki_hinei_kachomer.m4a","musique/lerer_oy_rebbe_piano.m4a","musique/lerer_oyfn_pripetchik.m4a","musique/lerer_shamil_nigun.m4a","musique/lerer_yaale_tachanuneinu.m4a","musique/lerer_hanuka_songs.m4a","musique/lerer_purim_songs.m4a","musique/lerer_passover_melodies.m4a","musique/lerer_nigun_shabbat_yom_tov.m4a","musique/lerer_chabad_jazz.m4a","musique/lerer_relaxing_flowing_water_1.m4a","musique/lerer_relaxing_flowing_water_2.m4a","musique/lerer_nigunim_rav_hillel_1.m4a","musique/lerer_nigunim_rav_hillel_2.m4a","musique/lerer_nigunim_rav_hillel_3.m4a","musique/lerer_nigunim_rav_hillel_4.m4a","musique/lerer_nigunim_for_babies_4_1.m4a","musique/lerer_nigunim_for_babies_4_2.m4a","musique/lerer_nigunim_for_babies_4_3.m4a","musique/lerer_nigunim_for_babies_4_4.m4a","musique/lerer_nigunim_for_babies_4_5.m4a"];
const CACHE_COQUILLE = `coquille-${VERSION}`;
// musique-2 : les morceaux en AAC (.m4a, 29/10) ; les MP3 de musique-1 sont effacés.
const CACHE_MUSIQUE = 'musique-2';

// Chaque fichier est redemandé au serveur (cache: 'no-cache', FWEBCODE-03) : avec max-age=600, un fichier
// changé moins de dix minutes après une visite entrait périmé dans la nouvelle coquille, sans requête,
// à côté du code neuf. Un fichier inchangé revient en 304, sans être retéléchargé.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_COQUILLE).then((c) => c.addAll(COQUILLE.map((u) => new Request(u, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const nom of await caches.keys()) {
      if (nom.startsWith('coquille-') && nom !== CACHE_COQUILLE) await caches.delete(nom);
      if (nom.startsWith('musique-') && nom !== CACHE_MUSIQUE) await caches.delete(nom);
    }
    // Un morceau que le site ne livre plus (13/11, FPRODUIT-05 : les niggounim dont la diffusion
    // publique n'est pas établie) ne reste pas non plus dans le téléphone.
    const musique = await caches.open(CACHE_MUSIQUE);
    for (const requete of await musique.keys()) {
      const chemin = new URL(requete.url).pathname;
      if (!MUSIQUE.some((f) => chemin.endsWith(`/${f}`))) await musique.delete(requete);
    }
    await self.clients.claim();
  })());
});

async function tranche(requete, reponse) {
  const plage = requete.headers.get('range');
  if (!plage) return reponse;
  const corps = await reponse.blob();
  const m = /bytes=(\d*)-(\d*)/.exec(plage);
  const taille = corps.size;
  let debut = m && m[1] !== '' ? Number(m[1]) : 0;
  let fin = m && m[2] !== '' ? Number(m[2]) : taille - 1;
  if (m && m[1] === '' && m[2] !== '') { debut = Math.max(0, taille - Number(m[2])); fin = taille - 1; }
  fin = Math.min(fin, taille - 1);
  if (debut > fin) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${taille}` } });
  return new Response(corps.slice(debut, fin + 1), {
    status: 206,
    headers: {
      'Content-Type': reponse.headers.get('Content-Type') || 'audio/mp4',
      'Content-Range': `bytes ${debut}-${fin}/${taille}`,
      'Content-Length': String(fin - debut + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Les morceaux livrés seulement : une adresse de /musique/ que le site ne sert plus n'est pas gardée.
  if (MUSIQUE.some((f) => url.pathname.endsWith(`/${f}`))) {
    const cle = url.origin + url.pathname;
    e.respondWith((async () => {
      const cache = await caches.open(CACHE_MUSIQUE);
      const garde = await cache.match(cle);
      if (garde) return tranche(e.request, garde);
      // Première écoute : le réseau sert la lecture, et le morceau entier
      // est gardé en même temps pour la suivante.
      e.waitUntil(fetch(cle).then((r) => (r.ok && r.status === 200 ? cache.put(cle, r) : null)).catch(() => {}));
      return fetch(e.request);
    })());
    return;
  }

  // La coquille : d'abord le téléphone, le réseau sinon. Une page ouverte
  // (navigation) retombe sur l'accueil gardé.
  e.respondWith((async () => {
    const garde = await caches.match(e.request, { ignoreSearch: true });
    if (garde) return garde;
    try {
      return await fetch(e.request);
    } catch (err) {
      if (e.request.mode === 'navigate') {
        const accueil = await caches.match('./');
        if (accueil) return accueil;
      }
      throw err;
    }
  })());
});
