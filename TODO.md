# TODO: Wettkampfseiten vereinheitlichen

Was sich in den Projekten noch doppelt und in den Layer gehört. Stand 22.12.2026.

## Offen

- [ ] **Interessenten-Formular (`InterestForm`)**: liegt in fünf Projekten in fünf leicht verschiedenen Fassungen
      (eskalation, eskalation-frankfurt, eskalation-essen, fire-trail-nesselwang, one-left-mannheim).
      Fassungen vergleichen, dann eine gemeinsame Komponente im Layer.
- [ ] **One Left Mannheim** auf `CompetitionsLayout` umstellen (nutzt noch den Branch `main` und ein eigenes Layout)
- [ ] **Schachmatt Mannheim** auf `CompetitionsLayout` umstellen (nutzt noch den Branch `main` und ein eigenes Layout)
- [ ] **wettkampf-vorlage** auf den aktuellen Aufbau bringen, sonst starten neue Seiten mit dem alten Stand

## Erledigt

- [x] **Faktenleiste** (`FaktenLeiste`): drei Fassungen (Frankfurt, Essen, Oberstdorf) zusammengeführt
- [x] **QR-Code** (`/qr-code.svg`): kommt aus dem Layer statt aus jedem Projekt
- [x] **Partner-Raster beim Schanzenlauf**: Unterstützer ohne Logo über `competition.partnersOhneLogo`
