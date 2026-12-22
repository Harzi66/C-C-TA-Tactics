// ==UserScript==
// @name         C&C-TA-Tactics
// @namespace    https://github.com/Harzi66
// @version      0.1.23
// @author       Harzi66
// @description  Tactical map tools for C&C Tiberium Alliances.
// @match        https://*.alliances.commandandconquer.com/*/index.aspx*
// @grant        none
// ==/UserScript==



// Changelog:
// Version 0.1.23:
// - Optionale transparente Flächenfüllung für Angriffs- und U-Waffen-Reichweiten.
// - Füllung ist separat schaltbar und wird dauerhaft gespeichert.

// Version 0.1.22:
// - Bei der Auswahl des Karten-Canvas werden Script-Overlays ausgeschlossen.
// - Das eigentliche Spielkarten-Canvas wird anhand seiner sichtbaren Fläche erkannt.

// Version 0.1.21:
// - Karten-Overlay auf denselben hohen z-index wie im Tunnel-Range-Skript gesetzt,
//   damit die taktischen Reichweiten sichtbar über der Spielkarte gezeichnet werden.

// Version 0.1.20:
// - Tactic-Registerkarte: Angriffs- und U-Waffen-Reichweiten um die zuletzt ausgewählte Basis.
// - Reichweitengeometrie aus CnC-TA Tunnel Range übernommen (Angriff 10, U-Waffen 8/10/12).
// - Beide Reichweiten unabhängig schaltbar; Einstellungen werden gespeichert.

// Version 0.1.19:
// - Einstellbare OFF-/DEFF-Reichweite entfernt und fest auf 10 Felder gesetzt.

// Version 0.1.18:
// - OFF-/DEFF-Suchradius ist im Bereich „Off & Deff“ von 1 bis 50 Felder einstellbar.
// - Suchradius wird gespeichert; Standardwert ist 25 Felder.

// Version 0.1.17:
// - OFF-/DEFF-Suchradius für den Test vorübergehend von 10 auf 20 Felder erweitert.

// Version 0.1.16:
// - Sortierung der OFF-/DEFF-Ergebnisse nach höchstem OFF- oder DEFF-Wert wählbar.
// - Sortierauswahl wird gespeichert und kann auch nach abgeschlossener Auswertung geändert werden.

// Version 0.1.15:
// - Der aktuelle Basiskontext wird beim Klick auf „OFF / DEFF ermitteln“ übernommen,
//   auch wenn das Tactics-Fenster bereits geöffnet bleibt.
// - Der Mittelpunkt wird damit vor jedem Suchlauf aktualisiert statt vom ersten Öffnen zu stammen.


// Version 0.1.12:
// - Ausgewähltes Kartenobjekt wird beim Anzeigen des Kontextmenüs zwischengespeichert.
// - OFF-/DEFF-Mittelpunkt wird beim Öffnen explizit aktualisiert und in Status/Konsole bestätigt.

// Version 0.1.11:
// - Vor jedem neuen OFF-/DEFF-Suchlauf werden alte Ergebnisse und Kartenlabels gelöscht.

// Version 0.1.10:
// - Eigene Allianzbasen werden standardmäßig übersprungen; die Checkbox erlaubt weiterhin
//   das bewusste Einbeziehen eigener Basen.

// Version 0.1.9:
// - OFF-/DEFF-Kartenlabels werden bei jedem neuen Suchlauf automatisch erneut eingeblendet,
//   sofern die Checkbox aktiviert ist – auch nach vorherigem zentralem Ausblenden.

// Version 0.1.8:
// - OFF-/DEFF-Werte werden als dauerhafte Kartenlabels an den Basen angezeigt.
// - Anzeige per Checkbox ein-/ausschaltbar; zentraler Kartenbutton blendet alle Labels aus.

// Version 0.1.7:
// - Checkbox zum Überspringen der eigenen Allianzbasen bei der OFF-/DEFF-Ermittlung.
// - Einstellung wird gespeichert; eigene Allianz-Spieler werden bereits vor dem Datenabruf gefiltert.

// Version 0.1.6:
// - Eigene und fremde Allianzbasen im eingestellten OFF-/DEFF-Suchradius werden über Kartenobjekte erkannt.
// - Öffentliche Basenlisten werden nur für Spieler im Suchbereich abgefragt.
// - OFF und DEFF werden für jede gefundene Basis ausgelesen und angezeigt.
// - Ursprüngliche Kartenansicht wird nach der Auswertung wiederhergestellt.


// Version 0.1.4:
// - Basisaufruf startet die Ruinensuche leicht verzögert nach dem Schließen des Spiel-Kontextmenüs,
//   damit die Kartenregion vor der Abfrage vollständig aktualisiert ist.
//
// Version 0.1.3:
// - Beim Öffnen über eine Basis wird deren Koordinate als Ruinen-Suchmittelpunkt übernommen.
// - Die Ruinensuche startet dadurch sofort mit dem eingestellten Suchradius.
//
// Version 0.1.2:
// - Kontextmenü-Button nach dem Vorbild von The Movement für Ruinen und Basen.
// - Informationsfenster und übrige Kontextmenüeinträge werden beim Öffnen geschlossen.
//
// Version 0.1.1:
// - Kontextmenü-Button „C&C-TA-Tactics“ wird jetzt auch bei ausgewählten Basen angezeigt.
// - Beim Öffnen über eine Basis bleibt der Ruinen-Mittelpunkt unverändert.

// Version 0.1.0:
// - Neues eigenständiges Script C&C-TA-Tactics auf Basis des RuineCleaners.
// - Tab-Navigation für Ruinen, Off & Deff sowie Tactic hinzugefügt.
// - Bisherige Ruinenfunktionen in den Tab „Ruinen“ übernommen.

// Übernommene RuineCleaner-Funktionen:
// - Anzeige der verbleibenden Lebensdauer gefundener Ruinen hinzugefügt.
// - Wahlweise Anzeige der Restlaufzeit oder des konkreten Ablaufdatums.
// - Ablaufzeitanzeigen direkt an den Ruinen auf der Karte.
// - Filter zum Ausblenden von Ruinen anhand ihrer verbleibenden Lebensdauer.
// - Einstellbarer Zeitraum für den Ablaufzeitfilter (1–24 Stunden).
// - Option zum Entfernen aller gefundenen Ruinen innerhalb der Reichweite.
// - Option zur Sortierung der Ruinen nach frühestem Ablaufzeitpunkt.
// - Automatisches Schließen der Ruinen-Informationsanzeige beim Öffnen des Tools.
// - Wiederherstellen zuvor entfernter Ruinen.
// - Automatisches Entfernen der zugehörigen Kartenanzeigen beim Wiederherstellen.
// - Neuen Karten-Button zum Ausblenden aller Ablaufzeitanzeigen hinzugefügt.
// - Gespeicherte Einstellungen bleiben beim erneuten Öffnen des Scripts erhalten.

(() => {
  'use strict';
  const KEY = '__cnctaTactics011';
  if (window[KEY]) return;

  const LANG_KEY = 'cncta-tactics-language';
  const LANGS = {
    de: {close:'Schließen',center:'Mittelpunkt:',none:'nicht gewählt',pick:'Ruine auf Karte wählen',pickNow:'Jetzt Ruine auf Karte anklicken …',radius:'Suchradius:',fields:'Felder',ready:'Bereit. Suche startet automatisch bei Mittelpunkt- oder Radiusänderung.',noSearch:'Noch keine Suche durchgeführt.',searching:'Suche läuft …',noRuins:'Keine Ruinen im Suchradius gefunden.',found:(n,r)=>`${n} Ruine(n) im Radius ${r} gefunden.`,remove:'Ruinen entfernen',restore:n=>`Ruinen wiederherstellen (${n})`,restoreTop:'Ruinen wiederherstellen',hideLabelsTop:'Anzeige ausblenden',invalidRuin:'Bitte eine echte Ruine auf der Karte auswählen.',regionMissing:'Kartenregion ist nicht verfügbar.',gridMissing:'Kartengitter oder Ruinen-Objekttyp nicht verfügbar.',noCenter:'Bitte zuerst eine Ruine als Mittelpunkt auswählen.',scanError:'Kartendaten konnten nicht gelesen werden.',removed:n=>`${n} Ruine(n) entfernt.`,partial:n=>`${n} Ruine(n) entfernt. Einige Ruinen konnten nicht entfernt werden.`,restoring:n=>`${n} Ruine(n) wiederhergestellt.`,restorePartial:n=>`${n} Ruine(n) wiederhergestellt. Die Wiederherstellung ist nicht vollständig.`,removeProgress:(i,n,d,f)=>`Entfernung läuft: ${i}/${n}\nErfolgreich: ${d} · Fehler: ${f}`,ended:'Entfernung beendet.',safe:e=>`Sicherer Zugriff nicht möglich: ${e}`,restoreError:e=>`Wiederherstellung nicht möglich: ${e}`,mapCoords:'Kartenkoordinaten konnten nicht ermittelt werden.',selected:'Die ausgewählte Ruine konnte nicht gelesen werden.',allInRange:'Alle gefundenen Ruinen innerhalb der Reichweite entfernen',expiryFilter:'Nur Ruinen mit weniger als:',sortExpiry:'Gefundene Ruinen nach Ablaufzeit sortieren',mapLabel:'Ablaufzeit auf der Karte anzeigen',displayMode:'Anzeige:',absolute:'Ablaufzeit',remainingMode:'Restlaufzeit',hours:'Stunden',remaining:'Rest',unknown:'Zeit unbekannt',hidden:(n)=>`${n} Ruine(n) wegen kurzer Restzeit ausgeblendet.`},
    en: {close:'Close',center:'Center:',none:'not selected',pick:'Select ruin on map',pickNow:'Click a ruin on the map …',radius:'Search radius:',fields:'Fields',ready:'Ready. Search starts automatically when center or radius changes.',noSearch:'No search performed yet.',searching:'Searching …',noRuins:'No ruins found within the search radius.',found:(n,r)=>`${n} ruin(s) found within radius ${r}.`,remove:'Remove ruins',restore:n=>`Restore ruins (${n})`,restoreTop:'Restore ruins',hideLabelsTop:'Hide display',invalidRuin:'Please select an actual ruin on the map.',regionMissing:'Map region is unavailable.',gridMissing:'Map grid or ruin object type is unavailable.',noCenter:'Please select a ruin as the center first.',scanError:'Could not read map data.',removed:n=>`${n} ruin(s) removed.`,partial:n=>`${n} ruin(s) removed. Some ruins could not be removed.`,restoring:n=>`${n} ruin(s) restored.`,restorePartial:n=>`${n} ruin(s) restored. Restoration is incomplete.`,removeProgress:(i,n,d,f)=>`Removing: ${i}/${n}\nSuccessful: ${d} · Failed: ${f}`,ended:'Removal finished.',safe:e=>`Safe access unavailable: ${e}`,restoreError:e=>`Restoration unavailable: ${e}`,mapCoords:'Could not determine map coordinates.',selected:'Could not read the selected ruin.',allInRange:'Remove all found ruins within range',expiryFilter:'Only remove ruins with less than:',sortExpiry:'Sort found ruins by expiry time',mapLabel:'Show expiry on map',displayMode:'Display:',absolute:'Expiry time',remainingMode:'Time remaining',hours:'hours',remaining:'left',unknown:'time unknown',hidden:(n)=>`${n} ruin(s) hidden due to short remaining time.`},
    es: {close:'Cerrar',center:'Centro:',none:'no seleccionado',pick:'Elegir ruina en el mapa',pickNow:'Haz clic en una ruina del mapa …',radius:'Radio de búsqueda:',fields:'Campos',ready:'Listo. La búsqueda comienza automáticamente al cambiar el centro o el radio.',noSearch:'Todavía no se ha realizado ninguna búsqueda.',searching:'Buscando …',noRuins:'No se encontraron ruinas dentro del radio.',found:(n,r)=>`${n} ruina(s) encontradas en un radio de ${r}.`,remove:'Eliminar ruinas',restore:n=>`Restaurar ruinas (${n})`,restoreTop:'Restaurar ruinas',hideLabelsTop:'Ocultar visualización',invalidRuin:'Selecciona una ruina real en el mapa.',regionMissing:'La región del mapa no está disponible.',gridMissing:'No está disponible la cuadrícula o el tipo de ruina.',noCenter:'Primero selecciona una ruina como centro.',scanError:'No se pudieron leer los datos del mapa.',removed:n=>`${n} ruina(s) eliminadas.`,partial:n=>`${n} ruina(s) eliminadas. Algunas no se pudieron eliminar.`,restoring:n=>`${n} ruina(s) restauradas.`,restorePartial:n=>`${n} ruina(s) restauradas. La restauración está incompleta.`,removeProgress:(i,n,d,f)=>`Eliminando: ${i}/${n}\nCorrectas: ${d} · Fallidas: ${f}`,ended:'Eliminación finalizada.',safe:e=>`Acceso seguro no disponible: ${e}`,restoreError:e=>`No se puede restaurar: ${e}`,mapCoords:'No se pudieron determinar las coordenadas.',selected:'No se pudo leer la ruina seleccionada.',allInRange:'Eliminar todas las ruinas encontradas dentro del alcance',expiryFilter:'Eliminar solo ruinas con menos de:',sortExpiry:'Ordenar ruinas encontradas por hora de expiración',mapLabel:'Mostrar vencimiento en el mapa',displayMode:'Mostrar:',absolute:'Hora de vencimiento',remainingMode:'Tiempo restante',hours:'horas',remaining:'restante',unknown:'tiempo desconocido',hidden:(n)=>`${n} ruina(s) ocultadas por tener poco tiempo restante.`},
    fr: {close:'Fermer',center:'Centre :',none:'non sélectionné',pick:'Choisir une ruine sur la carte',pickNow:'Cliquez sur une ruine sur la carte …',radius:'Rayon de recherche :',fields:'Cases',ready:'Prêt. La recherche démarre automatiquement si le centre ou le rayon change.',noSearch:'Aucune recherche effectuée.',searching:'Recherche …',noRuins:'Aucune ruine trouvée dans le rayon.',found:(n,r)=>`${n} ruine(s) trouvée(s) dans un rayon de ${r}.`,remove:'Supprimer les ruines',restore:n=>`Restaurer les ruines (${n})`,restoreTop:'Restaurer les ruines',hideLabelsTop:'Masquer l’affichage',invalidRuin:'Veuillez sélectionner une vraie ruine sur la carte.',regionMissing:'La région de la carte est indisponible.',gridMissing:'Grille ou type de ruine indisponible.',noCenter:'Veuillez d’abord choisir une ruine comme centre.',scanError:'Impossible de lire les données de la carte.',removed:n=>`${n} ruine(s) supprimée(s).`,partial:n=>`${n} ruine(s) supprimée(s). Certaines n’ont pas pu être supprimées.`,restoring:n=>`${n} ruine(s) restaurée(s).`,restorePartial:n=>`${n} ruine(s) restaurée(s). Restauration incomplète.`,removeProgress:(i,n,d,f)=>`Suppression : ${i}/${n}\nRéussies : ${d} · Échecs : ${f}`,ended:'Suppression terminée.',safe:e=>`Accès sécurisé indisponible : ${e}`,restoreError:e=>`Restauration impossible : ${e}`,mapCoords:'Impossible de déterminer les coordonnées.',selected:'Impossible de lire la ruine sélectionnée.',allInRange:'Supprimer toutes les ruines trouvées dans le rayon',expiryFilter:'Supprimer uniquement les ruines avec moins de :',sortExpiry:'Trier les ruines trouvées par heure d’expiration',mapLabel:'Afficher l’expiration sur la carte',displayMode:'Affichage :',absolute:'Heure d’expiration',remainingMode:'Temps restant',hours:'heures',remaining:'restant',unknown:'durée inconnue',hidden:(n)=>`${n} ruine(s) masquée(s) en raison du temps restant.`}
  };
  function detectGameLanguage(){
    try {
      const params=new URLSearchParams(location.search);
      const preferred=params.get('langPreferred') || params.get('lang');
      const locale=preferred || window.qx?.locale?.Manager?.getInstance?.()?.getLocale?.() || navigator.language || 'de';
      const code=String(locale).toLowerCase().slice(0,2);
      return LANGS[code]?code:'de';
    } catch(_){return 'de';}
  }
  let languageMode='auto';
  try { const saved=localStorage.getItem(LANG_KEY); if(saved==='de'||saved==='en'||saved==='es'||saved==='fr') languageMode=saved; } catch(_) {}
  let lang=languageMode==='auto'?detectGameLanguage():languageMode;
  let T=LANGS[lang];
  const STYLE = `
    #ct-panel{position:fixed;z-index:100000;top:125px;right:24px;width:260px;max-width:calc(100vw - 20px);background:#202832;color:#f1f5f9;border:1px solid #64748b;border-radius:8px;box-shadow:0 8px 28px #0009;font:13px Arial,sans-serif;display:none;}
    #ct-panel *{box-sizing:border-box}#ct-head{padding:9px 10px;background:#334155;border-radius:8px 8px 0 0;display:flex;justify-content:space-between;align-items:center;font-weight:bold;cursor:move;user-select:none;touch-action:none}
    #ct-body{padding:10px}#ct-panel button,#ct-panel input{font:inherit}#ct-panel button{cursor:pointer;border:1px solid #64748b;border-radius:4px;padding:6px 9px;background:#475569;color:white}#ct-panel button.primary{background:#166534;border-color:#22c55e}#ct-panel button.warn{background:#854d0e;border-color:#f59e0b}#ct-panel button:disabled{opacity:.45;cursor:default}
    #ct-panel .ct-row{display:flex;gap:8px;align-items:center;margin:8px 0}#ct-center-row{min-width:0}#ct-center-row strong{flex:1;min-width:0}#ct-language{width:64px;max-width:64px;padding:3px 2px;background:#0f172a;color:#e2e8f0;border:1px solid #475569;border-radius:4px;font:11px Arial,sans-serif}#ct-panel input[type=number]{width:70px;padding:5px;background:#0f172a;color:white;border:1px solid #64748b;border-radius:4px}
    #ct-status{margin:8px 0;padding:6px;background:#0f172a;border-radius:4px;min-height:32px;white-space:pre-wrap}#ct-results{max-height:160px;overflow:auto;background:#0f172a;border-radius:4px;padding:6px;font-family:monospace;font-size:12px}
    #ct-results div{padding:3px 0;border-bottom:1px solid #263445;display:flex;justify-content:space-between;gap:8px}#ct-results .ct-time{color:#a7f3d0;white-space:nowrap}#ct-expiry-row,#ct-all-range-row,#ct-map-label-row{display:flex;align-items:center;gap:6px;margin:7px 0;font-size:12px}#ct-map-label-mode{max-width:145px;padding:3px;background:#0f172a;color:#e2e8f0;border:1px solid #475569;border-radius:4px;font:11px Arial,sans-serif}#ct-expiry-row input[type=checkbox],#ct-all-range-row input[type=checkbox]{margin:0}#ct-expiry-hours{width:48px!important;padding:3px!important}#ct-actions{display:flex;flex-direction:column;gap:7px;margin-top:10px}#ct-actions button{width:100%;text-align:center}
    #ct-toolbar-restore{position:fixed;z-index:100001;display:none;padding:6px 15px;background:linear-gradient(to bottom,#8e1c16 0%,#64100d 48%,#3b0908 100%);color:#fff4d6;border:1px solid #e6b84a;border-radius:3px;box-shadow:0 2px 8px #000b,inset 0 1px 0 #f5d58a88;font:12px Arial,sans-serif;font-weight:bold;letter-spacing:.15px;text-shadow:0 1px 2px #000;white-space:nowrap;cursor:pointer}
    #ct-toolbar-hide-labels,#ct-toolbar-hide-off-labels{position:fixed;z-index:100001;display:none;padding:6px 15px;background:linear-gradient(to bottom,#8e1c16 0%,#64100d 48%,#3b0908 100%);color:#fff4d6;border:1px solid #e6b84a;border-radius:3px;box-shadow:0 2px 8px #000b,inset 0 1px 0 #f5d58a88;font:12px Arial,sans-serif;font-weight:bold;letter-spacing:.15px;text-shadow:0 1px 2px #000;white-space:nowrap;cursor:pointer}
    #ct-toolbar-hide-off-labels:hover{background:linear-gradient(to bottom,#b52a20 0%,#811710 52%,#510b09 100%);border-color:#ffe08a}
    #ct-toolbar-hide-labels:hover{background:linear-gradient(to bottom,#b52a20 0%,#811710 52%,#510b09 100%);border-color:#ffe08a}
    #ct-toolbar-hide-labels:active{background:linear-gradient(to bottom,#4b0908,#78120e)}
    #ct-toolbar-restore:hover{background:linear-gradient(to bottom,#b52a20 0%,#811710 52%,#510b09 100%);border-color:#ffe08a;box-shadow:0 3px 10px #000c,inset 0 1px 0 #fff0b0aa}
    #ct-toolbar-restore:active{background:linear-gradient(to bottom,#4b0908,#78120e)}
    #ct-tabs{display:flex;gap:4px;margin:0 0 10px;padding-bottom:7px;border-bottom:1px solid #475569}
    #ct-tabs .ct-tab{flex:1;min-width:0;padding:6px 3px;font-size:11px;font-weight:bold;background:#334155;border-color:#475569;white-space:nowrap}
    #ct-tabs .ct-tab.active{background:#166534;border-color:#22c55e;color:#fff}
    .ct-tab-panel[hidden]{display:none!important}
    .ct-placeholder{min-height:190px;padding:12px 9px;background:#0f172a;border:1px solid #334155;border-radius:5px;color:#e2e8f0}
    .ct-placeholder strong{display:block;font-size:14px;margin-bottom:10px}
    .ct-placeholder p{font-size:12px;line-height:1.5;color:#cbd5e1;margin:0}
  `;
  const css = document.createElement('style'); css.textContent = STYLE; document.head.appendChild(css);
  const panel = document.createElement('div'); panel.id = 'ct-panel';
  panel.innerHTML = `<div id="ct-head"><span id="ct-title">C&C-TA-Tactics 0.1.22</span><button id="ct-close" title="Schließen">✕</button></div>
    <div id="ct-body">
    <div id="ct-tabs" role="tablist" aria-label="Tactics-Bereiche">
      <button type="button" class="ct-tab active" data-tab="ruins" role="tab" aria-selected="true">Ruinen</button>
      <button type="button" class="ct-tab" data-tab="offdef" role="tab" aria-selected="false">Off &amp; Deff</button>
      <button type="button" class="ct-tab" data-tab="tactic" role="tab" aria-selected="false">Tactic</button>
    </div>
    <section id="ct-tab-ruins" class="ct-tab-panel active" role="tabpanel">
    <div class="ct-row ct-center-row"><span id="ct-center-label">Mittelpunkt:</span><strong id="ct-center">nicht gewählt</strong><select id="ct-language" title="Sprache" aria-label="Sprache"><option value="auto">Auto</option><option value="de">Deutsch</option><option value="en">English</option><option value="es">Español</option><option value="fr">Français</option></select></div>
    <div class="ct-row"><button id="ct-pick">Ruine auf Karte wählen</button></div>
    <div class="ct-row"><label id="ct-radius-label" for="ct-radius">Suchradius:</label><input id="ct-radius" type="number" min="1" max="50" value="10"><span id="ct-fields">Felder</span></div>
    <div id="ct-all-range-row"><input id="ct-all-range" type="checkbox"><label id="ct-all-range-label" for="ct-all-range">Alle gefundenen Ruinen innerhalb der Reichweite entfernen</label></div>
    <div id="ct-expiry-row"><input id="ct-expiry-enabled" type="checkbox"><label id="ct-expiry-label" for="ct-expiry-enabled">Ruinen vor Ablauf ausblenden:</label><input id="ct-expiry-hours" type="number" min="1" max="24" value="5"><span id="ct-expiry-unit">Stunden</span></div>
    <div id="ct-map-label-row"><input id="ct-map-label" type="checkbox"><label id="ct-map-label-label" for="ct-map-label">Ablaufzeit auf der Karte anzeigen</label><select id="ct-map-label-mode"><option value="remaining">Restlaufzeit</option><option value="absolute">Ablaufzeit</option></select></div>
    <div id="ct-sort-row" class="ct-row"><input id="ct-sort-expiry" type="checkbox"><label id="ct-sort-expiry-label" for="ct-sort-expiry">Gefundene Ruinen nach Ablaufzeit sortieren</label></div>
    <div id="ct-status">Bereit. Suche startet automatisch bei Mittelpunkt- oder Radiusänderung.</div>
    <div id="ct-results">Noch keine Suche durchgeführt.</div><div id="ct-actions"><button id="ct-remove" class="primary" disabled>Ruinen entfernen</button><button id="ct-restore" class="warn" disabled>Ruinen wiederherstellen (0)</button></div>
    </section>
    <section id="ct-tab-offdef" class="ct-tab-panel" role="tabpanel" hidden>
      <div class="ct-placeholder" style="min-height:0;padding:9px">
        <strong>OFF- und DEFF-Ermittlung</strong>
        <div class="ct-row" style="justify-content:space-between;margin:6px 0"><span>Ausgangsbasis:</span><b id="ct-off-center">nicht gewählt</b></div>
                <div class="ct-row" style="margin:7px 0;align-items:center"><input id="ct-off-skip-own" type="checkbox"><label for="ct-off-skip-own">Eigene Allianzbasen überspringen</label></div>
        <div class="ct-row" style="margin:7px 0;align-items:center"><input id="ct-off-map-label" type="checkbox"><label for="ct-off-map-label">OFF / DEFF auf der Karte anzeigen</label></div>
        <button id="ct-off-refresh" class="primary" style="width:100%">OFF / DEFF ermitteln / aktualisieren</button>
        <div id="ct-off-status" style="margin:8px 0;padding:6px;background:#0f172a;border-radius:4px;min-height:32px;white-space:pre-wrap">Bitte zuerst eine Basis über deren Karten-Kontextmenü öffnen.</div>
        <div id="ct-off-summary" style="margin:6px 0;font-weight:bold"></div>
        <div class="ct-row" style="align-items:center;gap:7px;margin:7px 0"><label for="ct-off-sort" style="white-space:nowrap">Sortieren nach:</label><select id="ct-off-sort" style="flex:1;min-width:0;padding:4px;background:#0f172a;color:#e2e8f0;border:1px solid #475569;border-radius:4px"><option value="off">Höchste OFF zuerst</option><option value="deff">Höchste DEFF zuerst</option><option value="combined">Höchster Wert (OFF / DEFF)</option></select></div>
        <div id="ct-off-results" style="max-height:210px;overflow:auto;background:#0f172a;border-radius:4px;padding:6px;font:11px monospace">Noch keine OFF-/DEFF-Auswertung.</div>
      </div>
    </section>
    <section id="ct-tab-tactic" class="ct-tab-panel" role="tabpanel" hidden>
      <div class="ct-placeholder" style="min-height:0">
        <strong>Taktische Reichweiten</strong>
        <div class="ct-row" style="justify-content:space-between;margin:6px 0"><span>Ausgewählte Basis:</span><b id="ct-tactic-center">nicht gewählt</b></div>
        <div class="ct-row" style="margin:7px 0;align-items:center"><input id="ct-tactic-attack" type="checkbox"><label for="ct-tactic-attack">Angriffs-Range (10 Felder)</label></div>
        <div class="ct-row" style="margin:7px 0;align-items:center"><input id="ct-tactic-uweapon" type="checkbox"><label for="ct-tactic-uweapon">U-Waffen-Range (8 / 10 / 12 Felder)</label></div>
        <div class="ct-row" style="margin:7px 0;align-items:center"><input id="ct-tactic-fill" type="checkbox"><label for="ct-tactic-fill">Transparente Flächenfüllung</label></div>
        <div id="ct-tactic-status" style="margin-top:8px;color:#cbd5e1;font-size:11px">Wähle eine Basis über das Karten-Kontextmenü aus.</div>
      </div>
    </section>
    </div>`;
  document.body.appendChild(panel);

  const TACTICS_TAB_KEY = 'cncta-tactics-active-tab';
  function activateTab(name){
    const valid=['ruins','offdef','tactic']; if(!valid.includes(name))name='ruins';
    panel.querySelectorAll('#ct-tabs .ct-tab').forEach(button=>{
      const active=button.dataset.tab===name;
      button.classList.toggle('active',active);
      button.setAttribute('aria-selected',active?'true':'false');
    });
    panel.querySelectorAll('.ct-tab-panel').forEach(view=>{
      const active=view.id===`ct-tab-${name}`;
      view.hidden=!active; view.classList.toggle('active',active);
    });
    try{localStorage.setItem(TACTICS_TAB_KEY,name);}catch(_){}
  }
  panel.querySelectorAll('#ct-tabs .ct-tab').forEach(button=>button.addEventListener('click',()=>activateTab(button.dataset.tab)));
  let initialTab='ruins';try{initialTab=localStorage.getItem(TACTICS_TAB_KEY)||'ruins';}catch(_){}
  activateTab(initialTab);

  const $ = id => panel.querySelector('#ct-' + id);
  function applyLanguage(){
    T=LANGS[lang]||LANGS.de;
    $('title').textContent=`C&C-TA-Tactics 0.1.21`;
    $('close').title=T.close; $('center-label').textContent=T.center; $('pick').textContent=picking?T.pickNow:T.pick;
    $('radius-label').textContent=T.radius; $('fields').textContent=T.fields;
    $('all-range-label').textContent=T.allInRange; $('expiry-label').textContent=T.expiryFilter; $('expiry-unit').textContent=T.hours; $('sort-expiry-label').textContent=T.sortExpiry;
    $('remove').textContent=T.remove; $('restore').textContent=T.restore(history.length);
    $('language').value=languageMode; $('language').title=lang==='de'?'Sprache wählen':lang==='en'?'Choose language':lang==='es'?'Elegir idioma':'Choisir la langue';
    if(!center)$('center').textContent=T.none;
    if($('status').textContent.startsWith('Bereit.')||$('status').textContent.startsWith('Ready.')||$('status').textContent.startsWith('Listo.')||$('status').textContent.startsWith('Prêt.')) setStatus(T.ready);
    if($('results').textContent==='Noch keine Suche durchgeführt.'||$('results').textContent==='No search performed yet.'||$('results').textContent==='Todavía no se ha realizado ninguna búsqueda.'||$('results').textContent==='Aucune recherche effectuée.') $('results').textContent=T.noSearch;
  }
  function setLanguage(mode){
    languageMode=mode;lang=mode==='auto'?detectGameLanguage():mode;
    try{if(mode==='auto')localStorage.removeItem(LANG_KEY);else localStorage.setItem(LANG_KEY,mode);}catch(_){}
    applyLanguage();
    if(center)scanRuins();
  }
  const POS_KEY = 'cncta-tactics-window-position';
  const RADIUS_KEY = 'cncta-tactics-search-radius';
  const EXPIRY_FILTER_KEY = 'cncta-tactics-expiry-filter';
  const ALL_RANGE_KEY = 'cncta-tactics-all-range';
  const EXPIRY_HOURS_KEY = 'cncta-tactics-expiry-hours';
  const SORT_EXPIRY_KEY = 'cncta-tactics-sort-expiry';
  const MAP_LABEL_KEY = 'cncta-tactics-map-label';
  const MAP_LABEL_MODE_KEY = 'cncta-tactics-map-label-mode';
  const RUIN_LIFETIME_STEPS = 86400; // 24 hours at 1,000 ms per server step
  // Restore the last selected radius across game reloads and panel reopenings.
  try {
    const savedRadius = Number(localStorage.getItem(RADIUS_KEY));
    if (Number.isFinite(savedRadius) && savedRadius >= 1 && savedRadius <= 50) $('radius').value = String(Math.round(savedRadius));
  } catch (_) {}
  try { const saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null'); if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) { panel.style.left = `${saved.left}px`; panel.style.top = `${saved.top}px`; panel.style.right = 'auto'; } } catch (_) {}
  let center = null, hits = [], allHits = [], picking = false, running = false, pendingScanTimer = null;
  let serverTime = null;
  try { $('expiry-enabled').checked = localStorage.getItem(EXPIRY_FILTER_KEY) === '1'; } catch (_) {}
  try { $('all-range').checked = localStorage.getItem(ALL_RANGE_KEY) === '1'; } catch (_) {}
  if ($('all-range').checked) $('expiry-enabled').checked = false;
  try { $('sort-expiry').checked = localStorage.getItem(SORT_EXPIRY_KEY) === '1'; } catch (_) {}
  try { $('map-label').checked = localStorage.getItem(MAP_LABEL_KEY) === '1'; } catch (_) {}
  try { const m=localStorage.getItem(MAP_LABEL_MODE_KEY); if(m==='absolute'||m==='remaining') $('map-label-mode').value=m; } catch (_) {}
  try { const h=Number(localStorage.getItem(EXPIRY_HOURS_KEY)); if(Number.isFinite(h)&&h>=1&&h<=24) $('expiry-hours').value=String(Math.round(h)); } catch (_) {}
  const history = [];
  let toolbarRestoreButton = null;
  let toolbarHideLabelsButton = null;
  let offToolbarHideLabelsButton = null;
  let toolbarMenuBar = null;
  const setStatus = s => $('status').textContent = s;
  const getRegion = () => ClientLib?.Vis?.VisMain?.GetInstance?.()?.get_Region?.() ?? null;
  const getWorld = () => ClientLib?.Data?.MainData?.GetInstance?.()?.get_World?.() ?? null;
  const coordsKey = (x,y) => `${x}:${y}`;
  function updateControls(){
    syncToolbarRestoreButton();
    $('center').textContent = center ? coordsKey(center.x,center.y) : T.none;
    $('remove').disabled = !hits.length || running;
    $('restore').disabled = !history.length || running;
    $('restore').textContent = T.restore(history.length);
  }
  function setCenterCoordinates(x,y,delay=0){
    const cx=Number(x),cy=Number(y);
    if(!Number.isFinite(cx)||!Number.isFinite(cy)){setStatus(T.mapCoords);return false;}
    center={x:cx,y:cy};hits=[];allHits=[];
    if(pendingScanTimer!==null){clearTimeout(pendingScanTimer);pendingScanTimer=null;}
    $('results').textContent=T.searching;updateControls();
    setStatus(`${T.center} ${coordsKey(center.x,center.y)} · ${T.searching}`);
    // A base context-menu selection is closed immediately afterwards. Defer its
    // first scan briefly so the game can finish closing the city info/menu and
    // settle the active map region before GetObjectFromPosition is queried.
    if(delay>0)pendingScanTimer=setTimeout(()=>{pendingScanTimer=null;scanRuins();},delay);
    else scanRuins();
    return true;
  }
  function setCenter(x,y,obj){
    const ruinType=ClientLib?.Vis?.VisObject?.EObjectType?.RegionRuin;
    if(!obj || ruinType==null || obj.get_VisObjectType?.()!==ruinType){setStatus(T.invalidRuin);return false;}
    return setCenterCoordinates(obj.get_RawX?.()??x,obj.get_RawY?.()??y);
  }
  function getServerTime(){
    const md=ClientLib?.Data?.MainData?.GetInstance?.();
    const time=md?.get_Time?.();
    if(!time||typeof time.GetServerStep!=='function'||typeof time.GetJSStepTime!=='function')return null;
    const step=Number(time.GetServerStep());
    return Number.isFinite(step)?{time,step}:null;
  }
  function getRemainingSteps(hit){
    if(!serverTime||!Number.isFinite(hit.createStep))return null;
    return hit.createStep+RUIN_LIFETIME_STEPS-serverTime.step;
  }
  function formatRemaining(steps){
    if(!Number.isFinite(steps))return T.unknown;
    if(steps<=0)return '0m';
    const totalMinutes=Math.ceil(steps/60),days=Math.floor(totalMinutes/1440),hours=Math.floor((totalMinutes%1440)/60),minutes=totalMinutes%60;
    return (days?`${days}d `:'')+(hours?`${hours}h `:'')+`${minutes}m`;
  }
  // QoX-Kartenlabels für gefundene Ruinen. Marker werden anhand derselben Koordinaten
  // wie die Ruinen geführt und bei jeder Änderung der Fundmenge synchronisiert.
  const ruinMarkers = new Map();
  let markerDisplaySuppressed=false;
  function removeRuinMarker(key){
    const entry=ruinMarkers.get(key); if(!entry)return;
    try{const desktop=qx?.core?.Init?.getApplication?.()?.getDesktop?.(); if(desktop&&entry.marker)desktop.remove(entry.marker); entry.marker?.dispose?.();}catch(e){console.debug('[C&C-TA-Tactics] Ruinenlabel konnte nicht entfernt werden:',e);}
    ruinMarkers.delete(key);
  }
  function clearRuinMarkers(){for(const key of [...ruinMarkers.keys()])removeRuinMarker(key);syncToolbarRestoreButton();}
  function expiryDate(hit){
    if(!serverTime||!Number.isFinite(hit.createStep))return null;
    const targetStep=hit.createStep+RUIN_LIFETIME_STEPS;
    try{const value=serverTime.time.GetJSStepTime(targetStep);const ms=value instanceof Date?value.getTime():Number(value);if(Number.isFinite(ms)&&ms>0)return new Date(ms);}catch(_){}
    try{const now=Number(serverTime.time.GetJSStepTime(serverTime.step));if(Number.isFinite(now)&&now>0)return new Date(now+(targetStep-serverTime.step)*1000);}catch(_){}
    return null;
  }
  function markerText(hit){
    if($('map-label-mode').value==='absolute'){
      const date=expiryDate(hit);return date?new Intl.DateTimeFormat(lang==='en'?'en-GB':lang==='es'?'es-ES':lang==='fr'?'fr-FR':'de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(date):T.unknown;
    }
    const left=getRemainingSteps(hit);return left===null?T.unknown:formatRemaining(left);
  }
  function createRuinMarker(hit){
    try{
      const app=qx?.core?.Init?.getApplication?.(),desktop=app?.getDesktop?.(),backgroundArea=app?.getBackgroundArea?.();
      const visMain=ClientLib?.Vis?.VisMain?.GetInstance?.(),region=visMain?.get_Region?.();
      if(!app||!desktop||!backgroundArea||!visMain||!region)return null;
      const marker=new qx.ui.container.Composite(new qx.ui.layout.Atom());
      const text=markerText(hit);
      const label=new qx.ui.basic.Label(text).set({decorator:new qx.ui.decoration.Decorator().set({color:'#f0b429',style:'solid',width:2,radius:5}),value:text,toolTipText:`Ruine ${hit.x}:${hit.y}`,textColor:'#ffffff',textAlign:'center',backgroundColor:'rgba(18,24,32,0.94)',font:new qx.bom.Font(10,['Arial']),rich:false,wrap:false,padding:3,allowGrowX:true,allowShrinkX:false});
      marker.add(label,{edge:'north'});
      const gw=region.get_GridWidth?.()??region.DATGZE?.(),gh=region.get_GridHeight?.()??region.IKICTJ?.();if(!Number.isFinite(gw)||!Number.isFinite(gh)){marker.dispose?.();return null;}
      desktop.addAfter(marker,backgroundArea,{left:visMain.ScreenPosFromWorldPosX(hit.x*gw),top:visMain.ScreenPosFromWorldPosY(hit.y*gh)});
      return {marker,label,x:hit.x,y:hit.y,text};
    }catch(e){console.warn('[C&C-TA-Tactics] Ruinenlabel konnte nicht erstellt werden:',e);return null;}
  }
  function syncRuinMarkers(){
    if(markerDisplaySuppressed||!$('map-label').checked){clearRuinMarkers();return;}
    const wanted=new Map(allHits.map(hit=>[coordsKey(hit.x,hit.y),hit]));
    for(const key of [...ruinMarkers.keys()])if(!wanted.has(key))removeRuinMarker(key);
    for(const [key,hit] of wanted){
      const text=markerText(hit),current=ruinMarkers.get(key);
      if(current){if(current.text!==text){current.label.setValue?.(text);current.label.set?.({value:text});current.text=text;}continue;}
      const entry=createRuinMarker(hit);if(entry)ruinMarkers.set(key,entry);
    }
    repositionRuinMarkers();
  }
  function repositionRuinMarkers(){
    if(!ruinMarkers.size)return;
    try{const visMain=ClientLib?.Vis?.VisMain?.GetInstance?.(),region=visMain?.get_Region?.();if(!visMain||!region)return;const gw=region.get_GridWidth?.()??region.DATGZE?.(),gh=region.get_GridHeight?.()??region.IKICTJ?.();if(!Number.isFinite(gw)||!Number.isFinite(gh))return;for(const e of ruinMarkers.values()){e.marker.setDomLeft(visMain.ScreenPosFromWorldPosX(e.x*gw));e.marker.setDomTop(visMain.ScreenPosFromWorldPosY(e.y*gh));}}catch(e){console.debug('[C&C-TA-Tactics] Ruinenlabels konnten nicht positioniert werden:',e);}
    syncToolbarRestoreButton();
  }

  function renderResults(){
    // Always display every discovered ruin. The expiry option only affects removal.
    hits=[...allHits];
    if($('sort-expiry').checked){
      hits.sort((a,b)=>{
        const leftA=getRemainingSteps(a),leftB=getRemainingSteps(b);
        if(leftA===null&&leftB!==null)return 1;
        if(leftB===null&&leftA!==null)return -1;
        if(leftA!==null&&leftB!==null&&leftA!==leftB)return leftA-leftB;
        return a.y-b.y||a.x-b.x;
      });
    }
    $('results').replaceChildren();
    if(!hits.length){$('results').textContent=T.noRuins;}
    else hits.forEach(h=>{
      const d=document.createElement('div'),coord=document.createElement('span'),time=document.createElement('span');
      coord.textContent=coordsKey(h.x,h.y);time.className='ct-time';
      const left=getRemainingSteps(h);time.textContent=left===null?T.unknown:`${formatRemaining(left)} ${T.remaining}`;
      d.append(coord,time);$('results').appendChild(d);
    });
    syncRuinMarkers();
    setStatus(T.found(allHits.length,Math.max(1,Math.min(50,Number($('radius').value)||10))));
    updateControls();
  }
  function scanRuins(){
    markerDisplaySuppressed=false;
    if(!center){setStatus(T.noCenter);return;}
    const region=getRegion(); if(!region){setStatus(T.regionMissing);return;}
    const gw=region.get_GridWidth?.()??region.DATGZE?.(),gh=region.get_GridHeight?.()??region.IKICTJ?.();
    const ruinType=ClientLib?.Vis?.VisObject?.EObjectType?.RegionRuin;
    if(!Number.isFinite(gw)||!Number.isFinite(gh)||ruinType==null){setStatus(T.gridMissing);return;}
    const radius=Math.max(1,Math.min(50,Number($('radius').value)||10));$('radius').value=radius;
    serverTime=getServerTime();
    const found=new Map();
    for(let dx=-radius;dx<=radius;dx++)for(let dy=-radius;dy<=radius;dy++){
      if(Math.hypot(dx,dy)>radius)continue;const wx=center.x+dx,wy=center.y+dy;let obj=null;
      try{obj=region.GetObjectFromPosition(wx*gw,wy*gh);}catch(_){}
      if(!obj||obj.get_VisObjectType?.()!==ruinType)continue;
      const x=Number(obj.get_RawX?.()??wx),y=Number(obj.get_RawY?.()??wy);
      let createStep=null;try{const n=Number(obj.get_CreateStep?.());if(Number.isFinite(n)&&n>0)createStep=n;}catch(_){}
      found.set(coordsKey(x,y),{x,y,createStep});
    }
    allHits=[...found.values()].sort((a,b)=>a.y-b.y||a.x-b.x);
    renderResults();
  }

  // Isolated adapter: mirrors only the required PlanRemove data operations; it never accesses TheMovement.
  let adapter=null;
  function createAdapter(){
    const C=ClientLib, world=getWorld(), region=getRegion();
    if(!world||!region)throw new Error('Welt oder Kartenregion nicht verfügbar.');
    const ruinProto=C.Vis.Region.RegionRuin.prototype;
    const cityProto=C.Vis.Region.RegionCity.prototype;
    const worldSectorProto=C.Data.WorldSector.prototype;
    const hubCtor=C.Data.EndGame.HubCenter.prototype.$ctor.toString();
    const ownershipName=hubCtor.match(/[a-z]\.([A-Z]{6})\([a-z],[a-z],\$I\.[A-Z]{6}\.NPC,0,0,100,(?:true|!0)\);/)?.[1];
    const worldSet=world[ownershipName];
    const objectsName=worldSectorProto.SetDetails.toString().match(/case \$I\.[A-Z]{6}\.City:.+?this\.([A-Z]{6})\.[A-Z]{6}\(\(?\(?[a-z]<<(?:16|0x10)\)?\|[a-z]\)?,[a-z]\)/)?.[1];
    const updateName=C.Vis.Region.Region.prototype.SetPosition.toString().match(/this\.([A-Z]{6})\(\)/)?.[1];
    const activeName=C.Vis.Region.Region.prototype.SetActive.toString().match(/this\.([A-Z]{6})\(\)/)?.[1];
    if(!ownershipName||typeof worldSet!=='function'||!objectsName||!updateName||!activeName)throw new Error('Spielinterne Kartenfunktionen konnten nicht sicher erkannt werden.');
    const activeFn=C.Vis.Region.Region.prototype[activeName].toString();
    const sectorMatch=activeFn.match(/([a-z])\.\$r=this\.([A-Z]{6})\.([A-Z]{6})\([a-z],\1\)/);
    const ctorMatch=activeFn.match(/\(new \$I\.([A-Z]{6})\)\.([A-Z]{6})\(this,/);
    if(!sectorMatch||!ctorMatch)throw new Error('Regionsektoren konnten nicht erkannt werden.');
    const sectorClass=$I[ctorMatch[1]], sectorCtor=sectorClass?.prototype?.[ctorMatch[2]]?.toString?.();
    const regionObjectsName=sectorCtor?.match(/this\.([A-Z]{6})=\$I\.[A-Z]{6,12}\.[A-Z]{6}\(\$I\.[A-Z]{6},(?:32|0x20),\s?(?:32|0x20)\)/)?.[1];
    if(!regionObjectsName)throw new Error('Regionsektor-Objektfeld nicht erkannt.');
    const regionSectorsName=sectorMatch[2], tryGetName=sectorMatch[3];
    const radiusName=C.Data.WorldSector.WorldObjectRuin.prototype.$ctor.toString().match(/this\.([A-Z]{6})=\(?\(?[a-z]>>9\)?&15\)?/)?.[1];
    const levelName=ruinProto.get_BaseLevel.toString().match(/return this\.([A-Z]{6})\.([A-Z]{6})/)?.[2];
    const playerIdName=ruinProto.get_PlayerId.toString().match(/(?:return |:)[A-Za-z]+\.([A-Z]{6});?}/)?.[1];
    const allianceIdName=ruinProto.get_AllianceId.toString().match(/(?:return |:)[A-Za-z]+\.([A-Z]{6});?}/)?.[1];
    const ruinWorldObjectName=ruinProto.get_BaseLevel.toString().match(/return this\.([A-Z]{6})\./)?.[1];
    if(!radiusName||!levelName||!playerIdName||!allianceIdName||!ruinWorldObjectName)throw new Error('Ruinen-Sicherungsdaten konnten nicht erkannt werden.');
    const encode=(x,y)=>((y%0x20)<<0x10)|(x%0x20);
    function regionSectorFor(x,y){const sid=world.GetWorldSectorByCoords(x,y).get_Id(),tmp={};if(!region[regionSectorsName][tryGetName](sid,tmp))return null;return tmp.b;}
    function updateVisuals(){region[updateName]();}
    function setInfluence(x,y,ownerType,ownerId,radius,level,blocked){worldSet.call(world,x,y,ownerType,ownerId,radius,level,blocked);}
    function remove(hit){
      const x=hit.x,y=hit.y,sector=world.GetWorldSectorByCoords(x,y),encoded=encode(x,y),worldObjects=sector[objectsName];
      const wo=worldObjects?.d?.[encoded]; if(!wo||wo.Type!==C.Data.WorldSector.ObjectType.Ruin)throw new Error(`Keine Weltsektor-Ruine bei ${x}:${y}.`);
      const vis=region.GetObjectFromPosition(x*(region.get_GridWidth?.()??region.DATGZE?.()),y*(region.get_GridHeight?.()??region.IKICTJ?.()));
      if(!vis||vis.get_VisObjectType?.()!==C.Vis.VisObject.EObjectType.RegionRuin)throw new Error(`Kartenruine bei ${x}:${y} nicht mehr vorhanden.`);
      const rs=regionSectorFor(x,y),rx=x%32,ry=y%32,visObj=rs?.[regionObjectsName]?.[rx]?.[ry];
      const snapshot={x,y,worldObject:wo,playerId:Number(vis.get_PlayerId?.()??0),allianceId:Number(vis.get_AllianceId?.()??0),territoryRadius:wo[radiusName],baseLevel:wo[levelName],regionObject:visObj};
      if(!Number.isFinite(snapshot.territoryRadius)||!Number.isFinite(snapshot.baseLevel))throw new Error(`Ruinenattribute bei ${x}:${y} sind unvollständig.`);
      delete worldObjects.d[encoded];
      setInfluence(x,y,C.Data.EOwnerType.Player,0,0,0,false);
      if(visObj){visObj.Dispose();rs[regionObjectsName][rx][ry]=null;}
      updateVisuals();return snapshot;
    }
    function restore(s){
      const sector=world.GetWorldSectorByCoords(s.x,s.y),encoded=encode(s.x,s.y),worldObjects=sector[objectsName];
      if(worldObjects.d[encoded])throw new Error(`Position ${s.x}:${s.y} ist inzwischen belegt; Wiederherstellung übersprungen.`);
      worldObjects.d[encoded]=s.worldObject;
      const hasAlliance=s.allianceId!==0||s.playerId===0,ownerType=hasAlliance?C.Data.EOwnerType.Alliance:C.Data.EOwnerType.Player,ownerId=hasAlliance?s.allianceId:s.playerId;
      setInfluence(s.x,s.y,ownerType,ownerId,s.territoryRadius,s.baseLevel,true);
      // The game rebuilds region visuals from world state; trigger the region update.
      updateVisuals();
    }
    return {remove,restore};
  }

  async function removeRuins(){
    if(running||!hits.length)return;
    try{adapter=adapter||createAdapter();}catch(e){console.error('[C&C-TA-Tactics] Adapter:',e);setStatus(T.safe(e.message));return;}
    running=true;updateControls();
    const threshold=Math.max(1,Math.min(24,Number($('expiry-hours').value)||5))*3600;
    const expiryFilter=$('expiry-enabled').checked;
    const queue=expiryFilter
      ? allHits.filter(hit=>{const left=getRemainingSteps(hit);return left!==null&&left<threshold;})
      : [...allHits];
    if(!queue.length){running=false;setStatus(T.noRuins);updateControls();return;}
    let done=0,failed=0;const removedKeys=new Set();
    for(const hit of queue){try{const snap=adapter.remove(hit);history.push(snap);removedKeys.add(coordsKey(hit.x,hit.y));done++;}catch(e){failed++;console.error('[C&C-TA-Tactics] Entfernen fehlgeschlagen:',hit,e);}
      setStatus(T.removeProgress(done+failed,queue.length,done,failed));updateControls();await new Promise(r=>setTimeout(r,120));}
    running=false;hits=[];allHits=allHits.filter(hit=>!removedKeys.has(coordsKey(hit.x,hit.y)));syncRuinMarkers();$('results').textContent=T.ended;setStatus(failed ? T.partial(done) : T.removed(done));updateControls();
    if(history.length>0){panel.style.display='none';stopPick();syncToolbarRestoreButton();}
  }
  function restoreRuins(){
    if(running||!history.length)return;
    // Beim Wiederherstellen sämtliche Kartenlabels entfernen und bis zum nächsten
    // bewussten Suchlauf unterdrücken. Die gespeicherte Checkbox-Auswahl bleibt erhalten.
    markerDisplaySuppressed=true;
    clearRuinMarkers();
    try{adapter=adapter||createAdapter();}catch(e){setStatus(T.restoreError(e.message));return;}
    let restored=0,failed=0;while(history.length){const s=history[history.length-1];try{adapter.restore(s);history.pop();restored++;}catch(e){failed++;console.error('[C&C-TA-Tactics] Wiederherstellung fehlgeschlagen:',s.x,s.y,e);break;}}
    // Kein automatischer Suchlauf: Die gerade entfernten Kartenlabels bleiben verschwunden.
    setStatus(failed ? T.restorePartial(restored) : T.restoring(restored));updateControls();
    if(restored>0&&history.length===0){panel.style.display='none';stopPick();}
  }
  function stopPick(){if(!picking)return;picking=false;document.removeEventListener('click',onMapClick,true);$('pick').textContent=T.pick;}
  function onMapClick(e){
    if(!picking||panel.contains(e.target))return;const canvas=[...document.querySelectorAll('canvas')].find(c=>c.offsetWidth&&c.offsetHeight);if(!canvas)return;
    const rect=canvas.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)return;
    const r=getRegion(),zoom=r?.get_ZoomFactor?.(),gw=r?.get_GridWidth?.()??r?.DATGZE?.(),gh=r?.get_GridHeight?.()??r?.IKICTJ?.(),px=r?.get_PosX?.(),py=r?.get_PosY?.();
    if(!r||!Number.isFinite(zoom)||zoom<=0||!Number.isFinite(gw)||!Number.isFinite(gh)||!Number.isFinite(px)||!Number.isFinite(py)){setStatus(T.mapCoords);stopPick();return;}
    const x=Math.floor((px+(e.clientX-rect.left)/zoom)/gw),y=Math.floor((py+(e.clientY-rect.top)/zoom)/gh);let obj=null;try{obj=r.GetObjectFromPosition(x*gw,y*gh);}catch(_){}
    if(setCenter(x,y,obj))stopPick();e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  }
  function enableDrag(){
    const head=$('head');let drag=null;
    head.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const rect=panel.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:rect.left,top:rect.top};head.setPointerCapture(e.pointerId);e.preventDefault();});
    head.addEventListener('pointermove',e=>{if(!drag)return;const left=Math.max(0,Math.min(window.innerWidth-panel.offsetWidth,drag.left+e.clientX-drag.x));const top=Math.max(0,Math.min(window.innerHeight-40,drag.top+e.clientY-drag.y));panel.style.left=`${left}px`;panel.style.top=`${top}px`;panel.style.right='auto';});
    const end=()=>{if(drag){try{const r=panel.getBoundingClientRect();localStorage.setItem(POS_KEY,JSON.stringify({left:r.left,top:r.top}));}catch(_){}}drag=null;};head.addEventListener('pointerup',end);head.addEventListener('pointercancel',end);
  }
  $('close').addEventListener('click',()=>{panel.style.display='none';stopPick();syncToolbarRestoreButton();});
  $('pick').addEventListener('click',()=>{if(picking){stopPick();return;}picking=true;$('pick').textContent=T.pickNow;document.addEventListener('click',onMapClick,true);});
  let radiusScanTimer=null;
  function scheduleRadiusScan(){
    const value = Number($('radius').value);
    if (Number.isFinite(value) && value >= 1 && value <= 50) {
      try { localStorage.setItem(RADIUS_KEY, String(Math.round(value))); } catch (_) {}
    }
    if(!center||running)return;
    clearTimeout(radiusScanTimer);
    radiusScanTimer=setTimeout(()=>{radiusScanTimer=null;scanRuins();},250);
  }
  $('language').addEventListener('change',e=>setLanguage(e.target.value));
  $('radius').addEventListener('input',scheduleRadiusScan);
  $('radius').addEventListener('change',scheduleRadiusScan);
  $('all-range').addEventListener('change',()=>{if($('all-range').checked)$('expiry-enabled').checked=false;try{localStorage.setItem(ALL_RANGE_KEY,$('all-range').checked?'1':'0');localStorage.setItem(EXPIRY_FILTER_KEY,$('expiry-enabled').checked?'1':'0');}catch(_){}if(allHits.length)renderResults();});
  $('expiry-enabled').addEventListener('change',()=>{if($('expiry-enabled').checked)$('all-range').checked=false;try{localStorage.setItem(EXPIRY_FILTER_KEY,$('expiry-enabled').checked?'1':'0');localStorage.setItem(ALL_RANGE_KEY,$('all-range').checked?'1':'0');}catch(_){}if(allHits.length)renderResults();});
  $('map-label').addEventListener('change',()=>{markerDisplaySuppressed=false;try{localStorage.setItem(MAP_LABEL_KEY,$('map-label').checked?'1':'0');}catch(_){}syncRuinMarkers();});
  $('map-label-mode').addEventListener('change',()=>{try{localStorage.setItem(MAP_LABEL_MODE_KEY,$('map-label-mode').value);}catch(_){}syncRuinMarkers();});
  $('sort-expiry').addEventListener('change',()=>{try{localStorage.setItem(SORT_EXPIRY_KEY,$('sort-expiry').checked?'1':'0');}catch(_){}if(allHits.length)renderResults();});
  $('expiry-hours').addEventListener('change',()=>{const v=Math.max(1,Math.min(24,Number($('expiry-hours').value)||5));$('expiry-hours').value=String(v);try{localStorage.setItem(EXPIRY_HOURS_KEY,String(v));}catch(_){}if(allHits.length)renderResults();});
  // Refresh countdowns from the game's server clock without rescanning the map.
  setInterval(()=>{if(allHits.length){serverTime=getServerTime();renderResults();syncRuinMarkers();}repositionRuinMarkers();},30000);
  setInterval(repositionRuinMarkers,500);
  $('remove').addEventListener('click',removeRuins);$('restore').addEventListener('click',restoreRuins);
  enableDrag();applyLanguage();
  function restorePanelPosition(){try{const r=panel.getBoundingClientRect();const left=Math.max(0,Math.min(window.innerWidth-panel.offsetWidth,r.left));const top=Math.max(0,Math.min(window.innerHeight-40,r.top));panel.style.left=`${left}px`;panel.style.top=`${top}px`;panel.style.right='auto';}catch(_){}}
  window.addEventListener('resize',()=>{if(panel.style.display!=='none')restorePanelPosition();});
  function positionToolbarRestoreButton(){
    if(!toolbarRestoreButton||!toolbarMenuBar)return;
    const bar=toolbarMenuBar.getBounds?.();
    const element=toolbarMenuBar.getContentElement?.()?.getDomElement?.();
    const rect=element?.getBoundingClientRect?.();
    const leftEdge=rect?.left??bar?.left??0;
    const rightEdge=rect?.right??((bar?.left??0)+(bar?.width??window.innerWidth));
    const bottomEdge=rect?.bottom??((bar?.top??0)+(bar?.height??0));
    const buttonWidth=toolbarRestoreButton.offsetWidth||140;
    const left=Math.max(6,Math.min(window.innerWidth-buttonWidth-6,(leftEdge+rightEdge-buttonWidth)/2));
    toolbarRestoreButton.style.left=`${left}px`;
    toolbarRestoreButton.style.top=`${Math.max(0,bottomEdge+8)}px`;
    if(toolbarHideLabelsButton){
      const hideWidth=toolbarHideLabelsButton.offsetWidth||140;
      const hideLeft=Math.max(6,Math.min(window.innerWidth-hideWidth-6,(leftEdge+rightEdge-hideWidth)/2));
      toolbarHideLabelsButton.style.left=`${hideLeft}px`;
      const offset=toolbarRestoreButton.style.display!=='none'?(toolbarRestoreButton.offsetHeight||30)+5:0;
      toolbarHideLabelsButton.style.top=`${Math.max(0,bottomEdge+8+offset)}px`;
    }
  }
  function syncToolbarRestoreButton(){
    if(!toolbarRestoreButton)return;
    const shouldShow=history.length>0&&panel.style.display==='none';
    toolbarRestoreButton.textContent=T.restoreTop;
    toolbarRestoreButton.style.display=shouldShow?'block':'none';
    if(toolbarHideLabelsButton){
      const showHide=panel.style.display==='none'&&(ruinMarkers.size>0||offMapMarkers.size>0);
      toolbarHideLabelsButton.textContent=T.hideLabelsTop;
      toolbarHideLabelsButton.style.display=showHide?'block':'none';
    }
    if(shouldShow||toolbarHideLabelsButton?.style.display==='block')positionToolbarRestoreButton();
  }
  // OFF-/DEFF-Auswertung: Suchreichweite fest auf 10 Felder gesetzt.
  const OFF_ATTACK_RANGE = 10;
  // Einen eventuell aus älteren Versionen gespeicherten Suchradius entfernen.
  try { localStorage.removeItem('cncta-tactics-off-range'); } catch (_) {}
  let offCenter = null, offBusy = false, offCycle = 0;
  // Zuletzt vom Spiel gemeldetes Karten-Kontextobjekt; wird beim Start jedes OFF-/DEFF-Laufs ausgewertet.
  let latestContextObject = null;
  const OFF_SKIP_OWN_KEY = 'cncta-tactics-off-skip-own';
  const offSkipOwn = $('off-skip-own');
  // Standardmäßig eigene Allianzbasen überspringen. Eine bereits gespeicherte
  // bewusste Nutzerauswahl (Checkbox an/aus) bleibt erhalten.
  try {
    const savedSkipOwn = localStorage.getItem(OFF_SKIP_OWN_KEY);
    offSkipOwn.checked = savedSkipOwn === null ? true : savedSkipOwn === '1';
    if (savedSkipOwn === null) localStorage.setItem(OFF_SKIP_OWN_KEY, '1');
  } catch (_) { offSkipOwn.checked = true; }
  offSkipOwn.addEventListener('change', () => { try { localStorage.setItem(OFF_SKIP_OWN_KEY, offSkipOwn.checked ? '1' : '0'); } catch (_) {} });
  const OFF_MAP_LABEL_KEY='cncta-tactics-off-map-label';
  const offMapLabelCheckbox=$('off-map-label');
  try{offMapLabelCheckbox.checked=localStorage.getItem(OFF_MAP_LABEL_KEY)==='1';}catch(_){}
  const offMapMarkers=new Map();
  let offMarkerDisplaySuppressed=false;
  const offMarkerKey=b=>`${b.x}:${b.y}`;
  function removeOffMarker(key){const e=offMapMarkers.get(key);if(!e)return;try{const d=qx?.core?.Init?.getApplication?.()?.getDesktop?.();if(d&&e.marker)d.remove(e.marker);e.marker?.dispose?.();}catch(_){}offMapMarkers.delete(key);}
  function clearOffMarkers(){for(const k of [...offMapMarkers.keys()])removeOffMarker(k);syncToolbarRestoreButton();}
  function createOffMarker(b){try{const app=qx?.core?.Init?.getApplication?.(),desktop=app?.getDesktop?.(),area=app?.getBackgroundArea?.(),vm=ClientLib?.Vis?.VisMain?.GetInstance?.(),region=vm?.get_Region?.();if(!app||!desktop||!area||!vm||!region)return null;const gw=region.get_GridWidth?.()??region.DATGZE?.(),gh=region.get_GridHeight?.()??region.IKICTJ?.();if(!Number.isFinite(gw)||!Number.isFinite(gh))return null;const marker=new qx.ui.container.Composite(new qx.ui.layout.Atom());const value=`OFF ${b.off==null?'—':b.off.toFixed(1)}  |  DEFF ${b.deff==null?'—':b.deff.toFixed(1)}`;const label=new qx.ui.basic.Label(value).set({decorator:new qx.ui.decoration.Decorator().set({color:'#38bdf8',style:'solid',width:1,radius:4}),value,toolTipText:`${b.name||b.owner} · ${b.alliance} · ${b.x}:${b.y}`,textColor:'#ffffff',textAlign:'center',backgroundColor:'rgba(12,25,40,0.94)',font:new qx.bom.Font(10,['Arial']),rich:false,wrap:false,padding:3,allowGrowX:true,allowShrinkX:false});marker.add(label,{edge:'north'});desktop.addAfter(marker,area,{left:vm.ScreenPosFromWorldPosX(b.x*gw),top:vm.ScreenPosFromWorldPosY(b.y*gh)});return{marker,label,x:b.x,y:b.y,value};}catch(e){console.debug('[C&C-TA-Tactics] OFF-/DEFF-Kartenlabel:',e);return null;}}
  function syncOffMarkers(){if(offMarkerDisplaySuppressed||!offMapLabelCheckbox.checked){clearOffMarkers();return;}const wanted=new Map((offLastResults||[]).map(b=>[offMarkerKey(b),b]));for(const k of [...offMapMarkers.keys()])if(!wanted.has(k))removeOffMarker(k);for(const [k,b] of wanted){const value=`OFF ${b.off==null?'—':b.off.toFixed(1)}  |  DEFF ${b.deff==null?'—':b.deff.toFixed(1)}`;if(offMapMarkers.has(k)){const e=offMapMarkers.get(k);if(e.value!==value){e.label.setValue?.(value);e.label.set?.({value});e.value=value;}continue;}const e=createOffMarker(b);if(e)offMapMarkers.set(k,e);}repositionOffMarkers();}
  function repositionOffMarkers(){if(!offMapMarkers.size)return;try{const vm=ClientLib?.Vis?.VisMain?.GetInstance?.(),r=vm?.get_Region?.(),gw=r?.get_GridWidth?.()??r?.DATGZE?.(),gh=r?.get_GridHeight?.()??r?.IKICTJ?.();if(!vm||!Number.isFinite(gw)||!Number.isFinite(gh))return;for(const e of offMapMarkers.values()){e.marker.setDomLeft(vm.ScreenPosFromWorldPosX(e.x*gw));e.marker.setDomTop(vm.ScreenPosFromWorldPosY(e.y*gh));}}catch(_){}syncToolbarRestoreButton();}
  let offLastResults=[];
  offMapLabelCheckbox.addEventListener('change',()=>{offMarkerDisplaySuppressed=false;try{localStorage.setItem(OFF_MAP_LABEL_KEY,offMapLabelCheckbox.checked?'1':'0');}catch(_){}syncOffMarkers();});
  setInterval(repositionOffMarkers,500);
  const offStatus = message => { $('off-status').textContent = message; };
  const offDistance = (x1,y1,x2,y2) => {
    try { const fn=ClientLib?.Base?.Util?.CalculateDistance; return Number(typeof fn==='function'?fn(x1,y1,x2,y2):Math.hypot(x1-x2,y1-y2)); }
    catch (_) { return Math.hypot(x1-x2,y1-y2); }
  };
  function offCommunicationManager(){ return ClientLib?.Net?.CommunicationManager?.GetInstance?.() ?? null; }
  function offPollFunction(){
    try { const proto=ClientLib?.Net?.CommunicationManager?.prototype; if(!proto)return null;
      for(const key of Object.keys(proto)) if(typeof proto[key]==='function' && proto[key].toString().includes('"Poll"')) return proto[key];
    } catch(_){} return null;
  }
  function offSendCommand(command,parameters,timeoutMs=20000){
    return new Promise((resolve,reject)=>{
      const cm=offCommunicationManager(), factory=webfrontend?.phe?.cnc?.Util?.createEventDelegate;
      if(!cm||typeof cm.SendSimpleCommand!=='function'||typeof factory!=='function'){reject(new Error('Spiel-Kommunikationsschnittstelle nicht verfügbar'));return;}
      let settled=false; const timer=setTimeout(()=>finish(new Error(command+': Zeitüberschreitung')),timeoutMs);
      const finish=(err,data)=>{if(settled)return;settled=true;clearTimeout(timer);err?reject(err):resolve(data);};
      try { const delegate=factory(ClientLib.Net.CommandResult,null,(_ctx,data)=>data==null?finish(new Error(command+': keine Daten erhalten')):finish(null,data)); cm.SendSimpleCommand(command,parameters,delegate,error=>finish(error||new Error(command+': Anfrage fehlgeschlagen'))); }
      catch(err){finish(err);}
    });
  }
  async function offLoadBase(id,cityCollection){
    const setView=ClientLib?.API?.Util?.SetPlayAreaView, mode=ClientLib?.Data?.PlayerAreaViewMode?.pavmNone;
    if(typeof setView!=='function'||mode==null||!cityCollection)throw new Error('Basis-Ladefunktion des Spielclients nicht verfügbar');
    return await new Promise((resolve,reject)=>{
      let settled=false;const started=Date.now();
      const finish=(err,city)=>{if(settled)return;settled=true;clearInterval(timer);err?reject(err):resolve(city);};
      const timer=setInterval(()=>{try{const city=cityCollection.get_CurrentCity?.();if(city&&Number(city.get_Id?.())===Number(id)){if(typeof city.get_FoundStep!=='function'||Boolean(city.get_FoundStep()))finish(null,city);}if(Date.now()-started>25000)finish(new Error('Basis '+id+': Laden nicht abgeschlossen'));}catch(e){finish(e);}},100);
      try {setView.call(ClientLib.API.Util,mode,Number(id),0,0);const cm=offCommunicationManager(),poll=offPollFunction();if(poll&&cm)poll.call(cm);}catch(e){finish(e);}
    });
  }
  function setOffCenter(x,y,obj=null){
    const cx=Number(x),cy=Number(y);if(!Number.isFinite(cx)||!Number.isFinite(cy))return false;
    offCenter={x:cx,y:cy};
    const name=String(obj?.get_Name?.()||'');
    $('off-center').textContent=`${cx}:${cy}`;
    $('off-status').textContent=`Neue Ausgangsbasis übernommen: ${cx}:${cy}${name?' · '+name:''}. OFF-/DEFF-Auswertung kann gestartet werden.`;
    console.info('[C&C-TA-Tactics] Neuer OFF-/DEFF-Mittelpunkt:',{x:cx,y:cy,name,id:obj?.get_Id?.()});
    return true;
  }
  function offOwnAllianceId(){
    const md=ClientLib?.Data?.MainData?.GetInstance?.();
    let alliance=null,player=null,ownCity=null;
    try{alliance=md?.get_Alliance?.();}catch(_){}
    try{player=md?.get_Player?.();}catch(_){}
    try{ownCity=md?.get_Cities?.()?.get_CurrentOwnCity?.();}catch(_){}
    try{const value=Number(alliance?.get_Id?.());if(Number.isFinite(value)&&value>0)return value;}catch(_){}
    for(const obj of [player,ownCity]){
      try{const value=Number(obj?.get_AllianceId?.());if(Number.isFinite(value)&&value>0)return value;}catch(_){}
    }
    return 0;
  }
  function offNearbyPlayerIds(region,gridW,gridH){
    const ids=new Map();
    for(let dx=-OFF_ATTACK_RANGE;dx<=OFF_ATTACK_RANGE;dx++)for(let dy=-OFF_ATTACK_RANGE;dy<=OFF_ATTACK_RANGE;dy++){
      if(Math.hypot(dx,dy)>OFF_ATTACK_RANGE)continue;
      const x=offCenter.x+dx,y=offCenter.y+dy;let obj=null;
      try{obj=region.GetObjectFromPosition(x*gridW,y*gridH);}catch(_){}
      if(!obj)continue;
      const playerId=Number(obj.get_PlayerId?.()),ox=Number(obj.get_RawX?.()??x),oy=Number(obj.get_RawY?.()??y);
      const allianceId=Number(obj.get_AllianceId?.()||0);
      if(Number.isFinite(playerId)&&playerId>0&&offDistance(ox,oy,offCenter.x,offCenter.y)<=OFF_ATTACK_RANGE){
        ids.set(playerId,{id:playerId,name:String(obj.get_PlayerName?.()||''),allianceId,alliance:String(obj.get_AllianceName?.()||'')});
      }
    }
    return [...ids.values()];
  }
  const OFF_SORT_KEY='cncta-tactics-off-sort';
  const offSortSelect=$('off-sort');
  try{const saved=localStorage.getItem(OFF_SORT_KEY);if(['off','deff','combined'].includes(saved))offSortSelect.value=saved;}catch(_){}
  function renderOffResults(){
    const mode=offSortSelect.value||'off';
    const sorted=offLastResults.slice().sort((a,b)=>{
      const av=mode==='deff'?a.deff:mode==='combined'?Math.max(a.off??-1,a.deff??-1):a.off;
      const bv=mode==='deff'?b.deff:mode==='combined'?Math.max(b.off??-1,b.deff??-1):b.off;
      return (bv??-1)-(av??-1)||String(a.name||'').localeCompare(String(b.name||''));
    });
    $('off-results').innerHTML=sorted.length?sorted.map(b=>`<div style="display:block;padding:4px 0;border-bottom:1px solid #263445"><div style="display:flex;justify-content:space-between;gap:6px"><span>${escapeHtml(b.owner)} · ${b.x}:${b.y}</span><b style="white-space:nowrap">${escapeHtml(b.alliance)}</b></div><div style="display:flex;justify-content:space-between;gap:8px;color:#a7f3d0"><span>${escapeHtml(b.name)}</span><span>OFF ${b.off===null?'—':b.off.toFixed(2)} · DEFF ${b.deff===null?'—':b.deff.toFixed(2)}</span></div></div>`).join(''):`Keine Basen im ${OFF_ATTACK_RANGE}-Felder-Bereich gefunden.`;
  }
  offSortSelect.addEventListener('change',()=>{try{localStorage.setItem(OFF_SORT_KEY,offSortSelect.value);}catch(_){}renderOffResults();});

  async function refreshOffData(){
    if(offBusy)return;
    // Das Tactics-Fenster kann offen bleiben, während der Spieler eine andere Basis
    // auf der Karte auswählt. Deshalb den zuletzt geöffneten Karten-Kontext JETZT
    // auswerten und nicht den Mittelpunkt vom ursprünglichen Öffnen weiterverwenden.
    try{
      const obj=latestContextObject;
      const types=ClientLib?.Vis?.VisObject?.EObjectType;
      const isBase=obj&&obj.get_VisObjectType?.()!==types?.RegionRuin;
      const x=Number(obj?.get_RawX?.()),y=Number(obj?.get_RawY?.());
      if(isBase&&Number.isFinite(x)&&Number.isFinite(y)){
        console.info('[C&C-TA-Tactics] OFF-/DEFF-Start: aktueller Kartenkontext', {name:obj.get_Name?.()||'',id:obj.get_Id?.(),x,y});
        setOffCenter(x,y,obj);
      }else{
        console.info('[C&C-TA-Tactics] OFF-/DEFF-Start: kein neuer Basiskontext; bisheriger Mittelpunkt bleibt',offCenter);
      }
    }catch(e){console.warn('[C&C-TA-Tactics] Aktueller Basiskontext konnte nicht übernommen werden:',e);}
    if(!offCenter){offStatus('Bitte zuerst eine Basis über deren Karten-Kontextmenü öffnen.');return;}
    // Ein neuer Suchlauf hebt das zentrale Ausblenden der OFF-/DEFF-Labels
    // automatisch auf, solange die Anzeige per Checkbox aktiviert bleibt.
    if(offMapLabelCheckbox.checked)offMarkerDisplaySuppressed=false;
    // Vor jedem neuen Suchlauf alte OFF-/DEFF-Ergebnisse und Kartenlabels entfernen.
    // So bleiben beim Wechsel des Mittelpunkts keine Werte aus dem vorherigen Bereich stehen.
    offLastResults=[];
    clearOffMarkers();
    const cycle=++offCycle;offBusy=true;$('off-refresh').disabled=true;$('off-summary').textContent='';$('off-results').textContent='';
    const md=ClientLib?.Data?.MainData?.GetInstance?.(),cities=md?.get_Cities?.(),region=getRegion();
    let originalCityId=null,originalViewMode=null;
    try{const current=cities?.get_CurrentCity?.()||cities?.get_CurrentOwnCity?.();originalCityId=current?.get_Id?.()??null;originalViewMode=window.qx?.core?.Init?.getApplication?.()?.getPlayArea?.()?.getViewMode?.()??null;}catch(_){}
    try{
      if(!region)throw new Error('Kartenregion ist nicht verfügbar');
      const gridW=region.get_GridWidth?.()??region.DATGZE?.(),gridH=region.get_GridHeight?.()??region.IKICTJ?.();
      if(!Number.isFinite(gridW)||!Number.isFinite(gridH))throw new Error('Kartengitter ist nicht verfügbar');
      offStatus(`Spieler der Basen im ${OFF_ATTACK_RANGE}-Felder-Bereich werden ermittelt …`);
      const allPlayers=offNearbyPlayerIds(region,gridW,gridH);
      const ownAllianceId=offSkipOwn.checked?offOwnAllianceId():0;
      if(offSkipOwn.checked&&!ownAllianceId)throw new Error('Eigene Allianz konnte nicht sicher erkannt werden. Filter bitte deaktivieren.');
      const skippedOwnPlayers=ownAllianceId?allPlayers.filter(p=>p.allianceId===ownAllianceId).length:0;
      const players=ownAllianceId?allPlayers.filter(p=>p.allianceId!==ownAllianceId):allPlayers;
      if(!players.length)throw new Error(allPlayers.length?'Im Bereich befinden sich nur Basen der eigenen Allianz.':`Im ${OFF_ATTACK_RANGE}-Felder-Bereich wurden keine Spielerbasen erkannt`);
      const byId=new Map();let playerFailures=0;
      for(const player of players){if(cycle!==offCycle)return;try{
        const data=await offSendCommand('GetPublicPlayerInfo',{id:player.id});
        if(!Array.isArray(data?.c))throw new Error('Keine öffentliche Basenliste');
        if(Number.isFinite(Number(data.i))&&Number(data.i)!==player.id)throw new Error('Spieler-ID stimmt nicht überein');
        for(const c of data.c){const id=Number(c?.i),x=Number(c?.x),y=Number(c?.y);
          if(Number.isFinite(id)&&Number.isFinite(x)&&Number.isFinite(y)&&offDistance(x,y,offCenter.x,offCenter.y)<=OFF_ATTACK_RANGE){
            byId.set(id,{id,x,y,off:null,deff:null,owner:String(data.n||player.name||player.id),alliance:String(data.an||player.alliance||'Unbekannt'),allianceId:Number(data.a||player.allianceId||0),name:String(c.n||'')});
          }
        }
      }catch(e){playerFailures++;console.warn('[C&C-TA-Tactics] Öffentliche Basenliste fehlgeschlagen:',player,e);}}
      const nearby=[...byId.values()].sort((a,b)=>a.y-b.y||a.x-b.x);
      offStatus(`${nearby.length} Basen im ${OFF_ATTACK_RANGE}-Felder-Bereich gefunden. OFF und DEFF werden geladen …`);
      let offRead=0,deffRead=0,failed=playerFailures,offTotal=0,deffTotal=0;
      for(const base of nearby){if(cycle!==offCycle)return;try{
        const city=await offLoadBase(base.id,cities);
        if(!city.get_IsGhostMode?.()){
          const off=Number(city.get_LvlOffense?.()),deff=Number(city.get_LvlDefense?.());
          if(Number.isFinite(off)&&off>=0){base.off=off;offRead++;offTotal+=off;}
          if(Number.isFinite(deff)&&deff>=0){base.deff=deff;deffRead++;deffTotal+=deff;}
          if(base.off===null||base.deff===null)failed++;
        }else failed++;
      }catch(e){failed++;console.warn('[C&C-TA-Tactics] OFF/DEFF konnte nicht gelesen werden:',base,e);}}
      if(cycle!==offCycle)return;
      offLastResults=nearby.slice();syncOffMarkers();
      renderOffResults();
      $('off-summary').textContent=`OFF ${offRead}/${nearby.length} · Summe ${offTotal.toFixed(2)} · Ø ${offRead?(offTotal/offRead).toFixed(2):'—'}\nDEFF ${deffRead}/${nearby.length} · Summe ${deffTotal.toFixed(2)} · Ø ${deffRead?(deffTotal/deffRead).toFixed(2):'—'}`;
      offStatus(`Auswertung abgeschlossen: ${players.length} Spieler geprüft${skippedOwnPlayers?`, ${skippedOwnPlayers} eigene Allianz-Spieler übersprungen`:''}.${failed?` Unvollständig: ${failed} Fehler.`:''}`);
    }catch(e){console.error('[C&C-TA-Tactics] OFF-/DEFF-Auswertung fehlgeschlagen:',e);offStatus('OFF-/DEFF-Auswertung fehlgeschlagen: '+(e?.message||e));}
    finally{
      if(originalCityId!=null&&cycle===offCycle){try{const restoreMode=originalViewMode??ClientLib?.Data?.PlayerAreaViewMode?.pavmNone;ClientLib.API.Util.SetPlayAreaView(restoreMode,Number(originalCityId),0,0);const cm=offCommunicationManager(),poll=offPollFunction();if(poll&&cm)poll.call(cm);}catch(e){console.warn('[C&C-TA-Tactics] Kartenansicht konnte nicht wiederhergestellt werden:',e);}}
      if(cycle===offCycle){offBusy=false;$('off-refresh').disabled=false;}
    }
  }
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
  $('off-refresh').addEventListener('click',refreshOffData);


  // Taktische Reichweiten: Geometrie und Kartenprojektion aus CnC-TA Tunnel Range.
  const TACTIC_ATTACK_KEY='cncta-tactics-range-attack';
  const TACTIC_UWEAPON_KEY='cncta-tactics-range-uweapon';
  const TACTIC_FILL_KEY='cncta-tactics-range-fill';
  let tacticCenter=null;
  let tacticShowAttack=false, tacticShowUWeapon=false, tacticShowFill=false;
  try{tacticShowAttack=localStorage.getItem(TACTIC_ATTACK_KEY)==='1';}catch(_){}
  try{tacticShowUWeapon=localStorage.getItem(TACTIC_UWEAPON_KEY)==='1';}catch(_){}
  try{tacticShowFill=localStorage.getItem(TACTIC_FILL_KEY)==='1';}catch(_){}
  $('tactic-attack').checked=tacticShowAttack;
  $('tactic-uweapon').checked=tacticShowUWeapon;
  $('tactic-fill').checked=tacticShowFill;

  const tacticCanvas=document.createElement('canvas');
  tacticCanvas.id='ct-tactic-range-overlay';
  tacticCanvas.style.cssText='position:fixed;z-index:2147482000;pointer-events:none;display:none;';
  document.body.appendChild(tacticCanvas);
  const tacticCtx=tacticCanvas.getContext('2d');

  function tacticRangeGeometry(radius){
    return {cornerCut:Math.round(radius*.7),edgeOffset:Math.round(radius*.4)};
  }
  function tacticInRange(dx,dy,radius){
    const {cornerCut}=tacticRangeGeometry(radius);
    const ax=Math.abs(dx),ay=Math.abs(dy);
    if(ax>radius||ay>radius)return false;
    const base=Math.min(ax,ay)<=radius-cornerCut||ax+ay<=2*radius-cornerCut;
    const diagonalExtension=Math.min(ax,ay)>radius-cornerCut&&ax+ay===2*radius-cornerCut+1;
    return base||diagonalExtension;
  }
  function tacticBoundarySegments(radius){
    const {edgeOffset}=tacticRangeGeometry(radius),segments=[];
    const edges=[[0,-1,0,0,1,0],[1,0,1,0,1,1],[0,1,1,1,0,1],[-1,0,0,1,0,0]];
    for(let dx=-radius;dx<=radius;dx++)for(let dy=-radius;dy<=radius;dy++){
      if(!tacticInRange(dx,dy,radius))continue;
      for(const [nx,ny,x1,y1,x2,y2] of edges){
        if(tacticInRange(dx+nx,dy+ny,radius))continue;
        const moveHorizontalLine=nx===0&&(
          (dx===-radius&&dy===-edgeOffset&&ny===-1)||
          (dx===-radius&&dy===edgeOffset&&ny===1)||
          (dx===radius&&dy===-edgeOffset&&ny===-1)||
          (dx===radius&&dy===edgeOffset&&ny===1));
        const moveVerticalLine=ny===0&&(
          (dx===-radius&&dy===-edgeOffset&&nx===-1)||
          (dx===-radius&&dy===edgeOffset&&nx===-1)||
          (dx===radius&&dy===-edgeOffset&&nx===1)||
          (dx===radius&&dy===edgeOffset&&nx===1));
        const moveNewHorizontal=nx===0&&(
          (dx===-edgeOffset&&dy===-radius&&ny===-1)||
          (dx===edgeOffset&&dy===-radius&&ny===-1)||
          (dx===-edgeOffset&&dy===radius&&ny===1)||
          (dx===edgeOffset&&dy===radius&&ny===1));
        const moveNewVertical=ny===0&&(
          (dx===-edgeOffset&&dy===-radius&&nx===-1)||
          (dx===edgeOffset&&dy===-radius&&nx===1)||
          (dx===-edgeOffset&&dy===radius&&nx===-1)||
          (dx===edgeOffset&&dy===radius&&nx===1));
        const shiftY=(moveHorizontalLine||moveNewHorizontal)?(dy<0?1:-1):0;
        const shiftX=(moveVerticalLine||moveNewVertical)?(dx<0?1:-1):0;
        segments.push({x1:dx+x1+shiftX,y1:dy+y1+shiftY,x2:dx+x2+shiftX,y2:dy+y2+shiftY});
      }
    }
    return segments;
  }
  function setTacticCenter(x,y,name=''){
    x=Number(x);y=Number(y);
    if(!Number.isFinite(x)||!Number.isFinite(y))return;
    tacticCenter={x,y,name};
    $('tactic-center').textContent=`${x}:${y}`;
    $('tactic-status').textContent=`Reichweiten-Mittelpunkt: ${x}:${y}${name?' · '+name:''}`;
    drawTacticRanges();
  }
  function drawTacticFill(radius,color,sx,sy){
    const segments=tacticBoundarySegments(radius);
    if(!segments.length)return;
    const pointKey=(x,y)=>`${x},${y}`;
    const byStart=new Map(segments.map(segment=>[pointKey(segment.x1,segment.y1),segment]));
    const first=segments[0];
    const startKey=pointKey(first.x1,first.y1);
    let current=first;
    let traced=0;
    tacticCtx.beginPath();
    tacticCtx.moveTo(sx(tacticCenter.x+first.x1),sy(tacticCenter.y+first.y1));
    while(current&&traced<segments.length){
      tacticCtx.lineTo(sx(tacticCenter.x+current.x2),sy(tacticCenter.y+current.y2));
      traced++;
      const nextKey=pointKey(current.x2,current.y2);
      if(nextKey===startKey)break;
      current=byStart.get(nextKey);
    }
    if(!current||traced!==segments.length||pointKey(current.x2,current.y2)!==startKey){
      tacticCtx.closePath();
      return;
    }
    tacticCtx.closePath();
    tacticCtx.save();
    tacticCtx.globalAlpha=0.15;
    tacticCtx.fillStyle=color;
    tacticCtx.fill();
    tacticCtx.restore();
  }
  function drawTacticRange(radius,color,region,sx,sy){
    const segments=tacticBoundarySegments(radius);
    tacticCtx.beginPath();
    for(const seg of segments){
      tacticCtx.moveTo(sx(tacticCenter.x+seg.x1),sy(tacticCenter.y+seg.y1));
      tacticCtx.lineTo(sx(tacticCenter.x+seg.x2),sy(tacticCenter.y+seg.y2));
    }
    tacticCtx.strokeStyle=color;tacticCtx.lineWidth=2.5;tacticCtx.lineJoin='miter';tacticCtx.stroke();
  }
  function drawTacticRanges(){
    if(!tacticCenter||(!tacticShowAttack&&!tacticShowUWeapon)){
      tacticCanvas.style.display='none';return;
    }
    const mapCanvas=[...document.querySelectorAll('canvas')]
      .filter(c=>c!==tacticCanvas&&c.id!=='tsr-overlay')
      .map(c=>({canvas:c,rect:c.getBoundingClientRect()}))
      .filter(item=>item.rect.width>0&&item.rect.height>0)
      .sort((a,b)=>(b.rect.width*b.rect.height)-(a.rect.width*a.rect.height))[0]?.canvas;
    const vm=ClientLib?.Vis?.VisMain?.GetInstance?.(),region=vm?.get_Region?.();
    if(!mapCanvas||!region){tacticCanvas.style.display='none';return;}
    const rect=mapCanvas.getBoundingClientRect();
    if(!rect.width||!rect.height){tacticCanvas.style.display='none';return;}
    tacticCanvas.style.display='block';
    tacticCanvas.style.left=`${rect.left}px`;tacticCanvas.style.top=`${rect.top}px`;
    tacticCanvas.style.width=`${rect.width}px`;tacticCanvas.style.height=`${rect.height}px`;
    const dpr=window.devicePixelRatio||1,w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
    if(tacticCanvas.width!==w||tacticCanvas.height!==h){tacticCanvas.width=w;tacticCanvas.height=h;}
    tacticCtx.setTransform(dpr,0,0,dpr,0,0);tacticCtx.clearRect(0,0,rect.width,rect.height);
    const gw=region.get_GridWidth?.()??region.DATGZE?.(),gh=region.get_GridHeight?.()??region.IKICTJ?.();
    if(!Number.isFinite(gw)||!Number.isFinite(gh))return;
    const sx=x=>region.ScreenPosFromWorldPosX(x*gw),sy=y=>region.ScreenPosFromWorldPosY(y*gh);
    if(tacticShowFill){
      if(tacticShowUWeapon){
        drawTacticFill(12,'#b36bff',sx,sy);
        drawTacticFill(10,'#ffd43b',sx,sy);
        drawTacticFill(8,'#24bfff',sx,sy);
      }
      if(tacticShowAttack)drawTacticFill(10,'#ff4545',sx,sy);
    }
    if(tacticShowUWeapon){
      drawTacticRange(8,'#24bfff',region,sx,sy);
      drawTacticRange(10,'#ffd43b',region,sx,sy);
      drawTacticRange(12,'#b36bff',region,sx,sy);
    }
    if(tacticShowAttack)drawTacticRange(10,'#ff4545',region,sx,sy);
    const cx=sx(tacticCenter.x+.5),cy=sy(tacticCenter.y+.5);
    tacticCtx.strokeStyle='#fff';tacticCtx.lineWidth=2;tacticCtx.beginPath();
    tacticCtx.moveTo(cx-8,cy);tacticCtx.lineTo(cx+8,cy);
    tacticCtx.moveTo(cx,cy-8);tacticCtx.lineTo(cx,cy+8);tacticCtx.stroke();
  }
  $('tactic-attack').addEventListener('change',()=>{
    tacticShowAttack=$('tactic-attack').checked;
    try{localStorage.setItem(TACTIC_ATTACK_KEY,tacticShowAttack?'1':'0');}catch(_){}
    drawTacticRanges();
  });
  $('tactic-uweapon').addEventListener('change',()=>{
    tacticShowUWeapon=$('tactic-uweapon').checked;
    try{localStorage.setItem(TACTIC_UWEAPON_KEY,tacticShowUWeapon?'1':'0');}catch(_){}
    drawTacticRanges();
  });
  $('tactic-fill').addEventListener('change',()=>{
    tacticShowFill=$('tactic-fill').checked;
    try{localStorage.setItem(TACTIC_FILL_KEY,tacticShowFill?'1':'0');}catch(_){}
    drawTacticRanges();
  });
  const tacticDrawTimer=setInterval(drawTacticRanges,180);
  window.addEventListener('resize',drawTacticRanges);
  window.addEventListener('scroll',drawTacticRanges,true);

  const api={open(){panel.style.display='block';syncToolbarRestoreButton();restorePanelPosition();setStatus(T.ready);updateControls();},openForRuin(obj){panel.style.display='block';syncToolbarRestoreButton();restorePanelPosition();const x=Number(obj?.get_RawX?.()),y=Number(obj?.get_RawY?.());if(Number.isFinite(x)&&Number.isFinite(y))setCenter(x,y,obj);else setStatus(T.selected);updateControls();},openForBase(obj){panel.style.display='block';syncToolbarRestoreButton();restorePanelPosition();const x=Number(obj?.get_RawX?.()),y=Number(obj?.get_RawY?.());if(Number.isFinite(x)&&Number.isFinite(y)){setOffCenter(x,y,obj);setTacticCenter(x,y,String(obj?.get_Name?.()||''));setCenterCoordinates(x,y,500);}else{offStatus('Ausgewählte Basis liefert keine gültigen Koordinaten.');setStatus(T.mapCoords);updateControls();}},close(){panel.style.display='none';stopPick();syncToolbarRestoreButton();}};window[KEY]=api;
  function registerScriptMenu(){try{const app=window.qx?.core?.Init?.getApplication?.();if(!app?.initDone||!app.getMenuBar?.()?.getScriptsButton){setTimeout(registerScriptMenu,1000);return;}
    const b=app.getMenuBar().getScriptsButton(),label='C&C-TA-Tactics';if(b.getMenu()?.getChildren?.().some(i=>i.getLabel?.()===label))return;b.Add(label);const item=b.getMenu().getChildren().find(i=>i.getLabel?.()===label);if(item)item.addListener('execute',()=>api.open());
  }catch(e){console.error('[C&C-TA-Tactics] Script-Menüeintrag:',e);setTimeout(registerScriptMenu,1500);}}


  // Temporary restore shortcut below the game toolbar, aligned to the Scripts button.
  // It uses the Cleaner warning-button appearance and never covers the toolbar itself.
  function registerToolbarRestoreButton(){
    try{
      const app=window.qx?.core?.Init?.getApplication?.();
      const menuBar=app?.getMenuBar?.();
      const scriptsButton=menuBar?.getScriptsButton?.();
      if(!menuBar||!scriptsButton){setTimeout(registerToolbarRestoreButton,1000);return;}
      if(toolbarRestoreButton){toolbarMenuBar=menuBar;syncToolbarRestoreButton();return;}
      toolbarMenuBar=menuBar;
      toolbarRestoreButton=document.createElement('button');
      toolbarRestoreButton.id='ct-toolbar-restore';
      toolbarRestoreButton.type='button';
      toolbarRestoreButton.textContent=T.restoreTop;
      toolbarRestoreButton.addEventListener('click',()=>{
        if(history.length)restoreRuins();
        syncToolbarRestoreButton();
      });
      document.body.appendChild(toolbarRestoreButton);
      toolbarHideLabelsButton=document.createElement('button');
      toolbarHideLabelsButton.id='ct-toolbar-hide-labels';
      toolbarHideLabelsButton.type='button';
      toolbarHideLabelsButton.textContent=T.hideLabelsTop;
      toolbarHideLabelsButton.addEventListener('click',()=>{
        markerDisplaySuppressed=true;
        clearRuinMarkers();offMarkerDisplaySuppressed=true;clearOffMarkers();
        syncToolbarRestoreButton();
      });
      document.body.appendChild(toolbarHideLabelsButton);
      window.addEventListener('resize',positionToolbarRestoreButton);
      syncToolbarRestoreButton();
    }catch(e){
      console.warn('[C&C-TA-Tactics] Restore-Button unter der Spielleiste:',e);
      setTimeout(registerToolbarRestoreButton,1500);
    }
  }

  // RegionCityMenu integration following The Movement's RegionMenu pattern.
  // The selected RegionObject is detected dynamically and the Tactics entry is
  // attached to the same submenu container used by The Movement.
  function registerRegionContextButton(){
    try{
      const MenuClass=window.webfrontend?.gui?.region?.RegionCityMenu;
      const menu=MenuClass?.getInstance?.();
      if(!menu){setTimeout(registerRegionContextButton,1000);return;}
      if(menu.__ct012Listener)return;
      const tickSource=MenuClass.prototype.onTick?.toString?.()||'';
      const memberMatch=tickSource.match(/this\.([A-Za-z0-9_]+)!==null\)?{?&?&?this\.[A-Za-z0-9_]+\(\)/);
      if(!memberMatch){
        console.warn('[C&C-TA-Tactics] Ausgewähltes Kartenobjekt im Kontextmenü nicht erkannt.');
        setTimeout(registerRegionContextButton,2000);return;
      }
      const selectedMember=memberMatch[1];
      let contextSelectedObject=null;
      const describeContextObject=(obj)=>{
        if(!obj)return null;
        let type=null;
        try{type=obj.get_VisObjectType?.()??null;}catch(_){}
        let x=null,y=null,id=null,name=null;
        try{x=obj.get_RawX?.()??null;}catch(_){}
        try{y=obj.get_RawY?.()??null;}catch(_){}
        try{id=obj.get_Id?.()??null;}catch(_){}
        try{name=obj.get_Name?.()??null;}catch(_){}
        return {name,id,x,y,type,constructor:obj.constructor?.name??null};
      };
      const blankMenu=new qx.ui.container.Composite(new qx.ui.layout.VBox(0)).set({padding:2});
      const button=new qx.ui.form.Button('C&C-TA-Tactics').set({paddingLeft:8,paddingRight:8});
      button.addListener('execute',()=>{
        // Use the object captured for the currently displayed context menu.
        // Some client builds clear/change the menu member while the menu closes.
        const liveSelected=menu[selectedMember];
        // The menu member is the authoritative current selection at click time.
        // The cached object is only a fallback because it may belong to the
        // previous context-menu opening when the Tactics panel stays open.
        const selected=liveSelected||contextSelectedObject;
        console.info('[C&C-TA-Tactics][CTX] execute',{
          selectedMember,
          live:describeContextObject(liveSelected),
          cached:describeContextObject(contextSelectedObject),
          chosen:describeContextObject(selected)
        });
        const types=ClientLib?.Vis?.VisObject?.EObjectType;
        const selectedType=selected?.get_VisObjectType?.();
        if(selectedType===types?.RegionRuin)api.openForRuin(selected);
        else api.openForBase(selected);
        contextSelectedObject=null;
        // Match The Movement's close behavior: close the selected object's
        // information window and preserve the currently selected city.
        try{
          const cities=ClientLib?.Data?.MainData?.GetInstance?.()?.get_Cities?.();
          const currentCityId=cities?.get_CurrentCityId?.();
          const backgroundArea=window.qx?.core?.Init?.getApplication?.()?.getBackgroundArea?.();
          if(typeof backgroundArea?.closeCityInfo==='function'){
            backgroundArea.closeCityInfo();
            if(currentCityId!==undefined&&currentCityId!==null) cities?.set_CurrentCityId?.(currentCityId);
          }
        }catch(e){console.warn('[C&C-TA-Tactics] Informationsfenster konnte nicht geschlossen werden:',e);}
      });
      menu.addListener('appear',()=>{
        try{
          const selected=menu[selectedMember];
          contextSelectedObject=selected||null;
          latestContextObject=selected||null;
          const selectedX=Number(selected?.get_RawX?.()),selectedY=Number(selected?.get_RawY?.());
          if(selected&&Number.isFinite(selectedX)&&Number.isFinite(selectedY)&&selected.get_VisObjectType?.()!==ClientLib?.Vis?.VisObject?.EObjectType?.RegionRuin)setTacticCenter(selectedX,selectedY,String(selected.get_Name?.()||''));
          console.info('[C&C-TA-Tactics][CTX] appear',{
            selectedMember,
            selected:describeContextObject(selected),
            menuVisible:menu.isVisible?.()??null
          });
          if(!menu.hasChildren?.())menu.add(blankMenu);
          const children=menu.getChildren?.()||[];
          if(!children.length)return;
          const subMenu=children[0];
          const types=ClientLib?.Vis?.VisObject?.EObjectType;
          const selectedType=selected?.get_VisObjectType?.();
          const isRuin=!!selected&&types?.RegionRuin!=null&&selectedType===types.RegionRuin;
          const RegionCity=ClientLib?.Vis?.Region?.RegionCity;
          const isBase=!!selected&&(
            (typeof RegionCity==='function'&&selected instanceof RegionCity)||
            (types?.RegionCityType!=null&&selectedType===types.RegionCityType)
          );
          const parent=button.getLayoutParent?.();
          if(isRuin||isBase){if(parent!==subMenu)subMenu.add(button);}
          else if(parent===subMenu)subMenu.remove(button);
        }catch(e){console.warn('[C&C-TA-Tactics] Kontextmenü konnte nicht aktualisiert werden:',e);}
      });
      menu.__ct012Listener=true;
      console.info('[C&C-TA-Tactics] Kontextmenü-Integration nach The Movement bereit.');
    }catch(e){console.warn('[C&C-TA-Tactics] Kontextmenü-Integration wartet:',e);setTimeout(registerRegionContextButton,1500);}
  }
  registerScriptMenu();registerToolbarRestoreButton();registerRegionContextButton();console.info('[C&C-TA-Tactics] Version 0.1.23 geladen.');
})();



