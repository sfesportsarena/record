function setupBooyah() {
    const ss = SpreadsheetApp.openById(
        CFG.RECORDS_SHEET_ID);
          const sh = ss.getSheetByName(CFG.RECORDS_TAB);
            if (!sh) throw new Error('Run setup() first.');

              sh.getRange('A3')
                  .setValue('2 CONTINUOUS BOOYAH - tick to scan')
                      .setFontWeight('bold');
                        sh.getRange('B3')
                            .insertCheckboxes().setValue(false);
                              sh.getRange('D3').setValue('Status:')
                                  .setFontWeight('bold');
                                    getLogSheet();

                                      ScriptApp.getProjectTriggers()
                                          .forEach(function (t) {
                                                const f = t.getHandlerFunction();
                                                      if (f === 'onTickEdit' || f === 'onTickAll') {
                                                              ScriptApp.deleteTrigger(f === 'x' ? t : t);
                                                                    }
                                                                        });
                                                                          ScriptApp.newTrigger('onTickAll')
                                                                              .forSpreadsheet(ss).onEdit().create();
                                                                              }

                                                                              function onTickAll(e) {
                                                                                if (!e || !e.range) return;
                                                                                  const sh = e.range.getSheet();
                                                                                    if (sh.getName() !== CFG.RECORDS_TAB) return;
                                                                                      if (e.range.getColumn() !== CFG.CHECK_COL) return;
                                                                                        const row = e.range.getRow();
                                                                                          if (row < 1 || row > 3) return;
                                                                                            if (e.range.getValue() !== true) return;

                                                                                              const lock = LockService.getScriptLock();
                                                                                                if (!lock.tryLock(5000)) {
                                                                                                    e.range.setValue(false);
                                                                                                        return;
                                                                                                          }
                                                                                                            const status = sh.getRange(row, 5);
                                                                                                              try {
                                                                                                                  status.setValue(row === 3
                                                                                                                        ? 'Checking 2 continuous Booyah...'
                                                                                                                              : 'Checking Match ' + row + '...');
                                                                                                                                  SpreadsheetApp.flush();
                                                                                                                                      status.setValue(row === 3
                                                                                                                                            ? checkDouble() : runMatchTick(row));
                                                                                                                                              } catch (err) {
                                                                                                                                                  status.setValue('ERROR: ' + err.message);
                                                                                                                                                    } finally {
                                                                                                                                                        e.range.setValue(false);
                                                                                                                                                            lock.releaseLock();
                                                                                                                                                              }
                                                                                                                                                              }

                                                                                                                                                              // Match tick = map record + squad record
                                                                                                                                                              function runMatchTick(match) {
                                                                                                                                                                const out = [];
                                                                                                                                                                  try {
                                                                                                                                                                      out.push('MAP: ' + processMatch(match));
                                                                                                                                                                        } catch (err) {
                                                                                                                                                                            out.push('MAP ERROR: ' + err.message);
                                                                                                                                                                              }
                                                                                                                                                                                try {
                                                                                                                                                                                    out.push('SQUAD: ' + checkSquad(match));
                                                                                                                                                                                      } catch (err) {
                                                                                                                                                                                          out.push('SQUAD ERROR: ' + err.message);
                                                                                                                                                                                            }
                                                                                                                                                                                              return out.join('  ||  ');
                                                                                                                                                                                              }
