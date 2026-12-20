import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.0:16',
  releaseNotes: {
    en_US:
      'A newer synced subscription list can no longer be overwritten by an older one arriving later. Tag and category views are now filtered on the server, and a view that no feed matches shows nothing.',
    es_ES:
      'Una lista de suscripciones sincronizada más reciente ya no puede ser sobrescrita por otra más antigua que llegue después. Las vistas de etiquetas y categorías ahora se filtran en el servidor, y una vista que no coincide con ningún feed no muestra nada.',
    de_DE:
      'Eine neuere synchronisierte Abo-Liste kann nicht mehr von einer älteren überschrieben werden, die später eintrifft. Tag- und Kategorieansichten werden jetzt auf dem Server gefiltert, und eine Ansicht, zu der kein Feed passt, zeigt nichts an.',
    pl_PL:
      'Nowsza zsynchronizowana lista subskrypcji nie może już zostać nadpisana przez starszą, która dotrze później. Widoki tagów i kategorii są teraz filtrowane na serwerze, a widok, do którego nie pasuje żaden kanał, nic nie pokazuje.',
    fr_FR:
      'Une liste d’abonnements synchronisée plus récente ne peut plus être écrasée par une plus ancienne arrivée ensuite. Les vues par tag et par catégorie sont désormais filtrées sur le serveur, et une vue à laquelle aucun flux ne correspond n’affiche rien.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
