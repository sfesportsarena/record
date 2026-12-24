function buildCertificate(team, kills, dateStr, mapName) {
    if (typeof Slides === 'undefined') {
        throw new Error('Enable the Google Slides API '
              + 'service (Services + > Google Slides API).');
                }
                  const folder = DriveApp.getFolderById(
                      CFG.DRIVE_FOLDER_ID);
                        const copy = DriveApp
                            .getFileById(CFG.SLIDE_TEMPLATE_ID)
                                .makeCopy('TEMP_' + team);
                                  const copyId = copy.getId();

                                    const values = {
                                        TEAM: String(team).toUpperCase(),
                                            KILLS: kills + ' kills',
                                                DATE: dateStr,
                                                    MAP: mapName
                                                      };

                                                        const pres = SlidesApp.openById(copyId);
                                                          const pageId = pres.getSlides()[0].getObjectId();
                                                            fillCertificate(pres, values);
                                                              pres.saveAndClose();
                                                                Utilities.sleep(3000);

                                                                  let blob = null, lastErr = null;
                                                                    for (let i = 0; i < 3 && !blob; i++) {
                                                                        try {
                                                                              blob = thumbPng(copyId, pageId);
                                                                                  } catch (err) {
                                                                                        lastErr = err;
                                                                                              Utilities.sleep(2500);
                                                                                                  }
                                                                                                    }
                                                                                                      if (!blob) {
                                                                                                          copy.setTrashed(true);
                                                                                                              throw new Error('PNG export failed: '
                                                                                                                    + (lastErr ? lastErr.message : ''));
                                                                                                                      }

                                                                                                                        const safe = function (s) {
                                                                                                                            return String(s).replace(/[^\w\-]+/g, '_');
                                                                                                                              };
                                                                                                                                const name = safe(team) + '_' + safe(mapName)
                                                                                                                                    + '_' + kills + 'kills_' + safe(dateStr)
                                                                                                                                        + '.png';
                                                                                                                                          const png = folder.createFile(blob.setName(name));
                                                                                                                                            copy.setTrashed(true);
                                                                                                                                              return png;
                                                                                                                                              }

                                                                                                                                              function thumbPng(presId, pageId) {
                                                                                                                                                const t = Slides.Presentations.Pages
                                                                                                                                                    .getThumbnail(presId, pageId, {
                                                                                                                                                          'thumbnailProperties.thumbnailSize': 'LARGE',
                                                                                                                                                                'thumbnailProperties.mimeType': 'PNG'
                                                                                                                                                                    });
                                                                                                                                                                      return UrlFetchApp.fetch(t.contentUrl).getBlob();
                                                                                                                                                                      }

                                                                                                                                                                      // Test the look only (no Discord, no records)
                                                                                                                                                                      function testBuild() {
                                                                                                                                                                        const d = Utilities.formatDate(
                                                                                                                                                                            new Date(), CFG.TZ, CFG.DATE_FORMAT);
                                                                                                                                                                              const f = buildCertificate(
                                                                                                                                                                                  'Bengal Victory Force', 39, d, 'Purgatory');
                                                                                                                                                                                    Logger.log(f.getUrl());
                                                                                                                                                                                    }
