function sendToDiscord(file, team, kills, mapName,
                       dateStr, oldKills, oldTeam) {
                         const hook = PropertiesService
                             .getScriptProperties()
                                 .getProperty('DISCORD_WEBHOOK_URL');
                                   if (!hook) throw new Error(
                                       'DISCORD_WEBHOOK_URL not set');

                                         let msg = '🏆 **NEW RECORD!** 🏆\n'
                                             + 'Congratulations **' + team + '**! 🎉 '
                                                 + 'You set a new **' + mapName
                                                     + '** record with **' + kills
                                                         + ' kills** on ' + dateStr + '. 🔥';
                                                           if (oldKills !== null) {
                                                               msg += '\nPrevious record: ' + oldKills
                                                                     + (oldTeam ? ' by ' + oldTeam : '') + '.';
                                                                       }

                                                                         const resp = UrlFetchApp.fetch(hook, {
                                                                             method: 'post',
                                                                                 payload: {
                                                                                       'payload_json': JSON.stringify(
                                                                                               { content: msg }),
                                                                                                     'files[0]': file.getBlob()
                                                                                                         },
                                                                                                             muteHttpExceptions: true
                                                                                                               });
                                                                                                                 if (resp.getResponseCode() >= 300) {
                                                                                                                     throw new Error('Discord error '
                                                                                                                           + resp.getResponseCode());
                                                                                                                             }
                                                                                                                             }