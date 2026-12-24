function setup() {
    const ss = SpreadsheetApp.openById(
        CFG.RECORDS_SHEET_ID);

          let sh = ss.getSheetByName(CFG.RECORDS_TAB)
              || ss.insertSheet(CFG.RECORDS_TAB);
                sh.getRange('A1:A2').setValues([
                    ['MATCH 1 - tick to scan'],
                        ['MATCH 2 - tick to scan']
                          ]).setFontWeight('bold');
                            sh.getRange('B1:B2')
                                .insertCheckboxes().setValue(false);
                                  sh.getRange('D1:D2').setValues(
                                      [['Status:'], ['Status:']])
                                          .setFontWeight('bold');

                                            // records table
                                              sh.getRange(CFG.HEADER_ROW, 1, 1, 4)
                                                  .setValues([['MAP', 'RECORD KILLS',
                                                                   'TEAM', 'DATE']])
                                                                       .setFontWeight('bold')
                                                                           .setBackground('#1a1a1a')
                                                                               .setFontColor('#ffffff');
                                                                                 const r0 = CFG.HEADER_ROW + 1;
                                                                                   CFG.MAPS.forEach(function (m, i) {
                                                                                       const c = sh.getRange(r0 + i, 1);
                                                                                           if (!c.getValue()) c.setValue(m);
                                                                                             });

                                                                                               // match -> map table (G4:H6)
                                                                                                 sh.getRange(CFG.HEADER_ROW, CFG.MATCH_COL, 1, 2)
                                                                                                     .setValues([['MATCH', 'MAPS']])
                                                                                                         .setFontWeight('bold')
                                                                                                             .setBackground('#1a1a1a')
                                                                                                                 .setFontColor('#ffffff');
                                                                                                                   sh.getRange(r0, CFG.MATCH_COL, 2, 1)
                                                                                                                       .setValues([[1], [2]]);
                                                                                                                         const dd = SpreadsheetApp.newDataValidation()
                                                                                                                             .requireValueInList(CFG.MAPS, true)
                                                                                                                                 .setAllowInvalid(false).build();
                                                                                                                                   sh.getRange(r0, CFG.MAP_COL, 2, 1)
                                                                                                                                       .setDataValidation(dd);

                                                                                                                                         sh.setColumnWidths(1, 5, 170);
                                                                                                                                           sh.setColumnWidth(CFG.MATCH_COL, 90);
                                                                                                                                             sh.setColumnWidth(CFG.MAP_COL, 140);

                                                                                                                                               let hs = ss.getSheetByName(CFG.HISTORY_TAB)
                                                                                                                                                   || ss.insertSheet(CFG.HISTORY_TAB);
                                                                                                                                                     if (hs.getLastRow() === 0) {
                                                                                                                                                         hs.appendRow(['DATE', 'MATCH', 'MAP',
                                                                                                                                                               'TEAM', 'KILLS', 'PREV KILLS',
                                                                                                                                                                     'PREV TEAM', 'IMAGE LINK']);
                                                                                                                                                                         hs.getRange(1, 1, 1, 8)
                                                                                                                                                                               .setFontWeight('bold');
                                                                                                                                                                                 }

                                                                                                                                                                                   ScriptApp.getProjectTriggers()
                                                                                                                                                                                       .forEach(function (t) {
                                                                                                                                                                                             if (t.getHandlerFunction() === 'onTickEdit')
                                                                                                                                                                                                     ScriptApp.deleteTrigger(t);
                                                                                                                                                                                                         });
                                                                                                                                                                                                           ScriptApp.newTrigger('onTickEdit')
                                                                                                                                                                                                               .forSpreadsheet(ss).onEdit().create();
                                                                                                                                                                                                               }
