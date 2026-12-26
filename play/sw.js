/* Kube – service worker, versjon fc959ed3997c */
const BASE = "/kube-test/play/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + 'fc959ed3997c';
const FILES = ["/kube-test/play/index.html","/kube-test/play/manifest.webmanifest","/kube-test/play/icons/icon-192.png","/kube-test/play/icons/maskable-192.png","/kube-test/play/icons/apple-touch-icon.png","/kube-test/play/icons/favicon-32.png","/kube-test/play/assets/AboutSheet-DkGPw9rU.js","/kube-test/play/assets/actions-DF9u83Cf.js","/kube-test/play/assets/backup-CafJ9XO7.js","/kube-test/play/assets/bandRoom-1xzxeUb6.js","/kube-test/play/assets/bests-Dr7gavmG.js","/kube-test/play/assets/board-BOqhJNs0.js","/kube-test/play/assets/challenge-AENPh0pE.js","/kube-test/play/assets/cheat-CCJtiRxL.css","/kube-test/play/assets/ChunkBoundary-BXzy9IJB.js","/kube-test/play/assets/clouds-QR6qh6j-.webp","/kube-test/play/assets/cockpit-CrmIAjWZ.js","/kube-test/play/assets/cockpit-Do7uNrrw.css","/kube-test/play/assets/contract-CPyBdS3W.js","/kube-test/play/assets/controls-fs9l9ile.js","/kube-test/play/assets/core-6Fox2abY.js","/kube-test/play/assets/cube-iSAOp81T.js","/kube-test/play/assets/CubesScreen-6u5ab7nb.css","/kube-test/play/assets/CubesScreen-OrzgH3CS.js","/kube-test/play/assets/debug-e29s2OK3.js","/kube-test/play/assets/dom-2FXj3HYi.js","/kube-test/play/assets/download-CtERMznk.js","/kube-test/play/assets/duel-BNcLNMiq.css","/kube-test/play/assets/duel-CY_OHoYl.js","/kube-test/play/assets/DuelLayers-Badni4Vk.js","/kube-test/play/assets/earth-CvNxVQs_.webp","/kube-test/play/assets/earth-kXCq-DS7.js","/kube-test/play/assets/earthDownload-B7wvdNV7.js","/kube-test/play/assets/earthLevels-CSK8qppi.js","/kube-test/play/assets/earthTextures-C9ioCSHE.js","/kube-test/play/assets/environment-0AKSZJ6Q.js","/kube-test/play/assets/facelets-CYJmnL7U.js","/kube-test/play/assets/facelets2-B5-L2laf.js","/kube-test/play/assets/FailedBody-BghoosaS.js","/kube-test/play/assets/failMailto-CaQkpOqW.js","/kube-test/play/assets/features-D4dUVg3H.js","/kube-test/play/assets/FeedbackSheet-BzSJuuqx.js","/kube-test/play/assets/forest-d9PqNKD-.js","/kube-test/play/assets/frameTime-C808YrEb.js","/kube-test/play/assets/gps-CcFEHWeB.css","/kube-test/play/assets/gps-DabP-MGC.js","/kube-test/play/assets/GpsScreen-Bu9OyuAm.css","/kube-test/play/assets/GpsScreen-C7M1FFu4.js","/kube-test/play/assets/GuideCheck-DXV4-v1X.js","/kube-test/play/assets/helpShowsEdit-BI4yioWF.js","/kube-test/play/assets/homePose-Dl5ch30m.js","/kube-test/play/assets/identity-B8QrPm73.js","/kube-test/play/assets/idle-Urq_uY1z.js","/kube-test/play/assets/index-Ci28Jekv.css","/kube-test/play/assets/index-Cn28rExY.js","/kube-test/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/play/assets/JoinScreen-Bj--GyV3.js","/kube-test/play/assets/keyHints-06D0FPgV.js","/kube-test/play/assets/keys-C0WUKiCO.js","/kube-test/play/assets/klipp-DZ0_18mP.js","/kube-test/play/assets/KTX2Loader-BCjs1eJo.js","/kube-test/play/assets/lantern-OoaLGgTy.js","/kube-test/play/assets/layerGhost-D_YE1sUY.js","/kube-test/play/assets/lazyDebug-B1232KN9.js","/kube-test/play/assets/learn-BvddiEXQ.js","/kube-test/play/assets/leave-BlBpZuKb.js","/kube-test/play/assets/legacyLooks-8Eg-yUMX.js","/kube-test/play/assets/listen-eRfkYB5a.js","/kube-test/play/assets/listName-DkeEyGQ9.js","/kube-test/play/assets/lookColors-DPp3Z3Du.js","/kube-test/play/assets/looks-B9-MhA3m.js","/kube-test/play/assets/marks-DhD57rME.js","/kube-test/play/assets/measure-BsfizGUy.js","/kube-test/play/assets/messages-X1Lopzwj.js","/kube-test/play/assets/messages.nb-BNZidl_s.js","/kube-test/play/assets/migrations-Qg347x8W.js","/kube-test/play/assets/modeTransition-BJMOx1JU.js","/kube-test/play/assets/moveDir-C0Ei3OQ2.js","/kube-test/play/assets/MovePad-BAuA56Ya.css","/kube-test/play/assets/MovePad-BL3clhwd.js","/kube-test/play/assets/MoveSigns-BSx5_hy0.js","/kube-test/play/assets/moveText-CaCRAv4G.js","/kube-test/play/assets/MyReplay-CI9WvmEQ.js","/kube-test/play/assets/name-DEF0HrWG.js","/kube-test/play/assets/nav-DYoiM6D3.js","/kube-test/play/assets/notation-CaTfMHiJ.js","/kube-test/play/assets/ocean-FPx_3zs1.js","/kube-test/play/assets/orientation-BiAhh8qT.js","/kube-test/play/assets/paint-CjpmoPKA.js","/kube-test/play/assets/pending-D1QxQjfu.js","/kube-test/play/assets/phoneBackup-Vr4r2X1J.js","/kube-test/play/assets/place-DY_pa9fe.js","/kube-test/play/assets/placeCache-B--XcW1Y.js","/kube-test/play/assets/plan-D0fZ7QM0.js","/kube-test/play/assets/PlayHelpRow-DdKLYHw-.js","/kube-test/play/assets/playPlan-18oWWji_.js","/kube-test/play/assets/precompile-4D_-pxn_.js","/kube-test/play/assets/prefs-CNxIwf7x.js","/kube-test/play/assets/preload-helper-CrqkzOrV.js","/kube-test/play/assets/ranked-aK6PD3iH.css","/kube-test/play/assets/ranked-B-pg-fy9.js","/kube-test/play/assets/rankedFlow-otuZWYxP.js","/kube-test/play/assets/RankedScreen-DPtwpSVt.js","/kube-test/play/assets/rankedSession-DrYaeQj8.js","/kube-test/play/assets/rankedTwo-wMZCwyTp.js","/kube-test/play/assets/react-CFYXFdqO.js","/kube-test/play/assets/realStart-O4lReP8a.js","/kube-test/play/assets/Recipe-Dpi5rdm3.js","/kube-test/play/assets/recognize-CPNuFlAB.js","/kube-test/play/assets/reload-CXdCTeLl.js","/kube-test/play/assets/replay-qsa6ucFi.js","/kube-test/play/assets/replayDb-C6U2CxT7.js","/kube-test/play/assets/replayLog-Kyws5OLp.js","/kube-test/play/assets/replays-DXGNEFfw.js","/kube-test/play/assets/reveal-CimG3ETn.js","/kube-test/play/assets/revealState-CUNmx4nV.js","/kube-test/play/assets/rewards-_sqh8KAW.js","/kube-test/play/assets/rewardsData-A6vNDURy.js","/kube-test/play/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/play/assets/roundFlow-WXKsTVfk.js","/kube-test/play/assets/roundMachine-DwBnZuAJ.js","/kube-test/play/assets/rounds-Bk2NBpDt.js","/kube-test/play/assets/RoundScreen-C_u3wkk_.css","/kube-test/play/assets/RoundScreen-DyPSoylS.js","/kube-test/play/assets/roundView-B679Dazj.js","/kube-test/play/assets/rules-DJUn4HCk.js","/kube-test/play/assets/rules2-ORYavFMz.js","/kube-test/play/assets/saved-Bs529oWY.js","/kube-test/play/assets/Say-2ovxkH8k.js","/kube-test/play/assets/ScanExperience-Cms_rMUw.js","/kube-test/play/assets/scanHost-9vhr5cs2.js","/kube-test/play/assets/ScanScreen-BQ0pylK9.js","/kube-test/play/assets/ScanScreen-B_keHskG.css","/kube-test/play/assets/scene-BCrCz9Z_.js","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/play/assets/scrambler-17cCyJC_.js","/kube-test/play/assets/scrambler.worker-BNjCPu-8.js","/kube-test/play/assets/ScrambleSheet-BXXhX-a1.js","/kube-test/play/assets/ScramblesSheet-BWeNo43x.js","/kube-test/play/assets/ScrambleSteps-DLe-v5hq.css","/kube-test/play/assets/ScrambleSteps-Dttmaoqg.js","/kube-test/play/assets/ScrambleView-B_YBb_4I.js","/kube-test/play/assets/sea-KcSBlHem.webp","/kube-test/play/assets/SettingsSheet-Dbcrirlm.js","/kube-test/play/assets/shareCard-CTlpm07_.js","/kube-test/play/assets/ShareSheet--t9L7Kqs.js","/kube-test/play/assets/ShareSheet-D_a5F9BZ.css","/kube-test/play/assets/SheetHost-DPBOGDYX.js","/kube-test/play/assets/Sheets-g8pPw1m_.js","/kube-test/play/assets/shell-B7K56IN6.js","/kube-test/play/assets/size2-Dkf1Sqhh.js","/kube-test/play/assets/sky-B7OsdqRY.js","/kube-test/play/assets/SkyRecords-3ItGGyzq.js","/kube-test/play/assets/SkyRecords-B0Q8ffYu.css","/kube-test/play/assets/slices-BmaEEM2j.js","/kube-test/play/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube-test/play/assets/SmartCubeMount-CIS2kYpG.js","/kube-test/play/assets/smartLinked-B92guKoB.js","/kube-test/play/assets/SmartOffer-CbXCqIoW.js","/kube-test/play/assets/SmartOffer-_wKVaoWi.css","/kube-test/play/assets/smartReady-RntSXVxu.js","/kube-test/play/assets/snapshot-BslVgMB3.js","/kube-test/play/assets/solves-BdrLfcGR.js","/kube-test/play/assets/SolveSheet-CR5Y_iNC.js","/kube-test/play/assets/soundClipsPlayer-DYrN23SQ.js","/kube-test/play/assets/stein-atlas-DIHe4h0B.webp","/kube-test/play/assets/stein-BG-hc_Rx.js","/kube-test/play/assets/stopt-CsRbBk4o.js","/kube-test/play/assets/store-BLt37OIv.js","/kube-test/play/assets/store-BYIc3snE.js","/kube-test/play/assets/store-DoP-5_BL.js","/kube-test/play/assets/studioRig-DSd5em_8.js","/kube-test/play/assets/t-CXmPWwyL.js","/kube-test/play/assets/terrain.worker-CqBzxqHc.js","/kube-test/play/assets/terrainCache-h8bL-JIo.js","/kube-test/play/assets/text-3ngIjPc6.js","/kube-test/play/assets/text-B4L2Ol38.js","/kube-test/play/assets/text-lenBzfdv.js","/kube-test/play/assets/three-D-43MJy7.js","/kube-test/play/assets/Toasts-D1eQzDwi.css","/kube-test/play/assets/Toasts-Dgxm3ZYF.js","/kube-test/play/assets/tokens-CgVohT2h.js","/kube-test/play/assets/viewControl-D-sOffU8.js","/kube-test/play/assets/WatchLayer-Dca0_Gxg.css","/kube-test/play/assets/WatchLayer-DoodYgS3.js","/kube-test/play/assets/wipeFlow-BYKcV55f.js","/kube-test/play/assets/wiping-C43ZGAKh.js","/kube-test/play/assets/World-jCkUrH_Y.js","/kube-test/play/assets/World-qWuyQixY.css","/kube-test/play/assets/WorldLeagues-Cakuxjie.css","/kube-test/play/assets/WorldLeagues-CbqGuLyZ.js","/kube-test/play/assets/WorldLink-D2Qsl9Qg.js","/kube-test/play/assets/worldModel-oiwEcQBL.js","/kube-test/play/assets/worldNav-Df8Fq8rr.js","/kube-test/play/assets/WorldWatch-VU3hDGoP.js","/kube-test/play/icons/monochrome-432.png","/kube-test/play/leaderboard-rules.html","/kube-test/play/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube-test/play/leaderboard-rules.html","/kube-test/play/lisenser.txt","/kube-test/play/privacy.html","/kube-test/play/terms.html"];
const ENTRY = "/kube-test/play/assets/index-Cn28rExY.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube-test/play/assets/AboutSheet-DkGPw9rU.js","/kube-test/play/assets/ChunkBoundary-BXzy9IJB.js","/kube-test/play/assets/CubesScreen-6u5ab7nb.css","/kube-test/play/assets/CubesScreen-OrzgH3CS.js","/kube-test/play/assets/DuelLayers-Badni4Vk.js","/kube-test/play/assets/FailedBody-BghoosaS.js","/kube-test/play/assets/FeedbackSheet-BzSJuuqx.js","/kube-test/play/assets/GpsScreen-Bu9OyuAm.css","/kube-test/play/assets/GpsScreen-C7M1FFu4.js","/kube-test/play/assets/GuideCheck-DXV4-v1X.js","/kube-test/play/assets/JoinScreen-Bj--GyV3.js","/kube-test/play/assets/KTX2Loader-BCjs1eJo.js","/kube-test/play/assets/MovePad-BAuA56Ya.css","/kube-test/play/assets/MovePad-BL3clhwd.js","/kube-test/play/assets/MoveSigns-BSx5_hy0.js","/kube-test/play/assets/MyReplay-CI9WvmEQ.js","/kube-test/play/assets/PlayHelpRow-DdKLYHw-.js","/kube-test/play/assets/RankedScreen-DPtwpSVt.js","/kube-test/play/assets/Recipe-Dpi5rdm3.js","/kube-test/play/assets/RoundScreen-C_u3wkk_.css","/kube-test/play/assets/RoundScreen-DyPSoylS.js","/kube-test/play/assets/Say-2ovxkH8k.js","/kube-test/play/assets/ScanExperience-Cms_rMUw.js","/kube-test/play/assets/ScanScreen-BQ0pylK9.js","/kube-test/play/assets/ScanScreen-B_keHskG.css","/kube-test/play/assets/ScrambleSheet-BXXhX-a1.js","/kube-test/play/assets/ScrambleSteps-DLe-v5hq.css","/kube-test/play/assets/ScrambleSteps-Dttmaoqg.js","/kube-test/play/assets/ScrambleView-B_YBb_4I.js","/kube-test/play/assets/ScramblesSheet-BWeNo43x.js","/kube-test/play/assets/SettingsSheet-Dbcrirlm.js","/kube-test/play/assets/ShareSheet--t9L7Kqs.js","/kube-test/play/assets/ShareSheet-D_a5F9BZ.css","/kube-test/play/assets/SheetHost-DPBOGDYX.js","/kube-test/play/assets/Sheets-g8pPw1m_.js","/kube-test/play/assets/SkyRecords-3ItGGyzq.js","/kube-test/play/assets/SkyRecords-B0Q8ffYu.css","/kube-test/play/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube-test/play/assets/SmartCubeMount-CIS2kYpG.js","/kube-test/play/assets/SmartOffer-CbXCqIoW.js","/kube-test/play/assets/SmartOffer-_wKVaoWi.css","/kube-test/play/assets/SolveSheet-CR5Y_iNC.js","/kube-test/play/assets/Toasts-D1eQzDwi.css","/kube-test/play/assets/Toasts-Dgxm3ZYF.js","/kube-test/play/assets/WatchLayer-Dca0_Gxg.css","/kube-test/play/assets/WatchLayer-DoodYgS3.js","/kube-test/play/assets/World-jCkUrH_Y.js","/kube-test/play/assets/World-qWuyQixY.css","/kube-test/play/assets/WorldLeagues-Cakuxjie.css","/kube-test/play/assets/WorldLeagues-CbqGuLyZ.js","/kube-test/play/assets/WorldLink-D2Qsl9Qg.js","/kube-test/play/assets/WorldWatch-VU3hDGoP.js","/kube-test/play/assets/actions-DF9u83Cf.js","/kube-test/play/assets/backup-CafJ9XO7.js","/kube-test/play/assets/bandRoom-1xzxeUb6.js","/kube-test/play/assets/bests-Dr7gavmG.js","/kube-test/play/assets/board-BOqhJNs0.js","/kube-test/play/assets/challenge-AENPh0pE.js","/kube-test/play/assets/cheat-CCJtiRxL.css","/kube-test/play/assets/clouds-QR6qh6j-.webp","/kube-test/play/assets/cockpit-CrmIAjWZ.js","/kube-test/play/assets/cockpit-Do7uNrrw.css","/kube-test/play/assets/contract-CPyBdS3W.js","/kube-test/play/assets/controls-fs9l9ile.js","/kube-test/play/assets/core-6Fox2abY.js","/kube-test/play/assets/cube-iSAOp81T.js","/kube-test/play/assets/debug-e29s2OK3.js","/kube-test/play/assets/dom-2FXj3HYi.js","/kube-test/play/assets/download-CtERMznk.js","/kube-test/play/assets/duel-BNcLNMiq.css","/kube-test/play/assets/duel-CY_OHoYl.js","/kube-test/play/assets/earth-CvNxVQs_.webp","/kube-test/play/assets/earth-kXCq-DS7.js","/kube-test/play/assets/earthDownload-B7wvdNV7.js","/kube-test/play/assets/earthLevels-CSK8qppi.js","/kube-test/play/assets/earthTextures-C9ioCSHE.js","/kube-test/play/assets/environment-0AKSZJ6Q.js","/kube-test/play/assets/facelets-CYJmnL7U.js","/kube-test/play/assets/facelets2-B5-L2laf.js","/kube-test/play/assets/failMailto-CaQkpOqW.js","/kube-test/play/assets/features-D4dUVg3H.js","/kube-test/play/assets/forest-d9PqNKD-.js","/kube-test/play/assets/frameTime-C808YrEb.js","/kube-test/play/assets/gps-CcFEHWeB.css","/kube-test/play/assets/gps-DabP-MGC.js","/kube-test/play/assets/helpShowsEdit-BI4yioWF.js","/kube-test/play/assets/homePose-Dl5ch30m.js","/kube-test/play/assets/identity-B8QrPm73.js","/kube-test/play/assets/idle-Urq_uY1z.js","/kube-test/play/assets/index-Ci28Jekv.css","/kube-test/play/assets/index-Cn28rExY.js","/kube-test/play/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube-test/play/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube-test/play/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube-test/play/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube-test/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/play/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube-test/play/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube-test/play/assets/keyHints-06D0FPgV.js","/kube-test/play/assets/keys-C0WUKiCO.js","/kube-test/play/assets/klipp-DZ0_18mP.js","/kube-test/play/assets/kubelyd-CEjb4k5i.wav","/kube-test/play/assets/lantern-OoaLGgTy.js","/kube-test/play/assets/layerGhost-D_YE1sUY.js","/kube-test/play/assets/lazyDebug-B1232KN9.js","/kube-test/play/assets/learn-BvddiEXQ.js","/kube-test/play/assets/leave-BlBpZuKb.js","/kube-test/play/assets/legacyLooks-8Eg-yUMX.js","/kube-test/play/assets/listName-DkeEyGQ9.js","/kube-test/play/assets/listen-eRfkYB5a.js","/kube-test/play/assets/lookColors-DPp3Z3Du.js","/kube-test/play/assets/looks-B9-MhA3m.js","/kube-test/play/assets/marks-DhD57rME.js","/kube-test/play/assets/measure-BsfizGUy.js","/kube-test/play/assets/messages-X1Lopzwj.js","/kube-test/play/assets/messages.nb-BNZidl_s.js","/kube-test/play/assets/migrations-Qg347x8W.js","/kube-test/play/assets/modeTransition-BJMOx1JU.js","/kube-test/play/assets/moveDir-C0Ei3OQ2.js","/kube-test/play/assets/moveText-CaCRAv4G.js","/kube-test/play/assets/name-DEF0HrWG.js","/kube-test/play/assets/nav-DYoiM6D3.js","/kube-test/play/assets/notation-CaTfMHiJ.js","/kube-test/play/assets/ocean-FPx_3zs1.js","/kube-test/play/assets/orientation-BiAhh8qT.js","/kube-test/play/assets/paint-CjpmoPKA.js","/kube-test/play/assets/pending-D1QxQjfu.js","/kube-test/play/assets/phoneBackup-Vr4r2X1J.js","/kube-test/play/assets/place-DY_pa9fe.js","/kube-test/play/assets/placeCache-B--XcW1Y.js","/kube-test/play/assets/plan-D0fZ7QM0.js","/kube-test/play/assets/playPlan-18oWWji_.js","/kube-test/play/assets/precompile-4D_-pxn_.js","/kube-test/play/assets/prefs-CNxIwf7x.js","/kube-test/play/assets/preload-helper-CrqkzOrV.js","/kube-test/play/assets/ranked-B-pg-fy9.js","/kube-test/play/assets/ranked-aK6PD3iH.css","/kube-test/play/assets/rankedFlow-otuZWYxP.js","/kube-test/play/assets/rankedSession-DrYaeQj8.js","/kube-test/play/assets/rankedTwo-wMZCwyTp.js","/kube-test/play/assets/react-CFYXFdqO.js","/kube-test/play/assets/realStart-O4lReP8a.js","/kube-test/play/assets/recognize-CPNuFlAB.js","/kube-test/play/assets/reload-CXdCTeLl.js","/kube-test/play/assets/replay-qsa6ucFi.js","/kube-test/play/assets/replayDb-C6U2CxT7.js","/kube-test/play/assets/replayLog-Kyws5OLp.js","/kube-test/play/assets/replays-DXGNEFfw.js","/kube-test/play/assets/reveal-CimG3ETn.js","/kube-test/play/assets/revealState-CUNmx4nV.js","/kube-test/play/assets/rewards-_sqh8KAW.js","/kube-test/play/assets/rewardsData-A6vNDURy.js","/kube-test/play/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/play/assets/roundFlow-WXKsTVfk.js","/kube-test/play/assets/roundMachine-DwBnZuAJ.js","/kube-test/play/assets/roundView-B679Dazj.js","/kube-test/play/assets/rounds-Bk2NBpDt.js","/kube-test/play/assets/rules-DJUn4HCk.js","/kube-test/play/assets/rules2-ORYavFMz.js","/kube-test/play/assets/saved-Bs529oWY.js","/kube-test/play/assets/scanHost-9vhr5cs2.js","/kube-test/play/assets/scene-BCrCz9Z_.js","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube-test/play/assets/scrambler-17cCyJC_.js","/kube-test/play/assets/scrambler.worker-BNjCPu-8.js","/kube-test/play/assets/sea-KcSBlHem.webp","/kube-test/play/assets/shareCard-CTlpm07_.js","/kube-test/play/assets/shell-B7K56IN6.js","/kube-test/play/assets/size2-Dkf1Sqhh.js","/kube-test/play/assets/sky-B7OsdqRY.js","/kube-test/play/assets/slices-BmaEEM2j.js","/kube-test/play/assets/smartLinked-B92guKoB.js","/kube-test/play/assets/smartReady-RntSXVxu.js","/kube-test/play/assets/snapshot-BslVgMB3.js","/kube-test/play/assets/solves-BdrLfcGR.js","/kube-test/play/assets/soundClipsPlayer-DYrN23SQ.js","/kube-test/play/assets/stein-BG-hc_Rx.js","/kube-test/play/assets/stein-atlas-DIHe4h0B.webp","/kube-test/play/assets/stopt-CsRbBk4o.js","/kube-test/play/assets/store-BLt37OIv.js","/kube-test/play/assets/store-BYIc3snE.js","/kube-test/play/assets/store-DoP-5_BL.js","/kube-test/play/assets/studioRig-DSd5em_8.js","/kube-test/play/assets/t-CXmPWwyL.js","/kube-test/play/assets/terrain.worker-CqBzxqHc.js","/kube-test/play/assets/terrainCache-h8bL-JIo.js","/kube-test/play/assets/text-3ngIjPc6.js","/kube-test/play/assets/text-B4L2Ol38.js","/kube-test/play/assets/text-lenBzfdv.js","/kube-test/play/assets/three-D-43MJy7.js","/kube-test/play/assets/tokens-CgVohT2h.js","/kube-test/play/assets/viewControl-D-sOffU8.js","/kube-test/play/assets/wipeFlow-BYKcV55f.js","/kube-test/play/assets/wiping-C43ZGAKh.js","/kube-test/play/assets/worldModel-oiwEcQBL.js","/kube-test/play/assets/worldNav-Df8Fq8rr.js","/kube-test/play/icons/apple-touch-icon.png","/kube-test/play/icons/favicon-32.png","/kube-test/play/icons/favicon-64.png","/kube-test/play/icons/icon-1024.png","/kube-test/play/icons/icon-192.png","/kube-test/play/icons/icon-512.png","/kube-test/play/icons/maskable-192.png","/kube-test/play/icons/maskable-512.png","/kube-test/play/icons/monochrome-432.png","/kube-test/play/index.html","/kube-test/play/leaderboard-rules.html","/kube-test/play/lisenser.txt","/kube-test/play/manifest.webmanifest","/kube-test/play/privacy.html","/kube-test/play/screenshots/bred.jpg","/kube-test/play/screenshots/telefon.jpg","/kube-test/play/splash/splash-1125x2436.png","/kube-test/play/splash/splash-1170x2532.png","/kube-test/play/splash/splash-1179x2556.png","/kube-test/play/splash/splash-1206x2622.png","/kube-test/play/splash/splash-1284x2778.png","/kube-test/play/splash/splash-1290x2796.png","/kube-test/play/splash/splash-1320x2868.png","/kube-test/play/splash/splash-750x1334.png","/kube-test/play/splash/splash-828x1792.png","/kube-test/play/terms.html"]);
// Filer ved behov som tas med fra forrige lager når navnet er det samme (vri-lyden, R5). De hentes aldri ved installasjonen.
const KEEP = ["/kube-test/play/assets/kubelyd-CEjb4k5i.wav"];
// Filene med innholdet i navnet.
const ASSETS = BASE + 'assets/';
// Bildene til stedene som lastes ned (jorda, sted-jorda.md 2.4): et eget, varig lager. Navnet begynner ikke med PREFIX («kube:»), ellers sletter activate det ved hver oppdatering, og 10 MB måtte lastes ned på nytt.
// Appen rydder gamle versjoner selv (src/engine/world/placeCache.ts) og sletter lageret i «Delete all data».
const PLACES_CACHE = 'kube-steder:' + BASE;
const PLACES_DIR = BASE + 'steder/';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // Lagrene fra tidligere versjoner. Bare lagrene til denne appen (PREFIX): andre apper på samme domene har sine egne.
      const older = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
      const previous = async (url) => {
        for (const name of older) {
          const hit = await caches.match(url, { cacheName: name });
          if (hit) return hit;
        }
        return null;
      };
      const responses = await Promise.all(
        FILES.map(async (url) => {
          const hashed = url.startsWith(ASSETS);
          const kept = hashed ? await previous(url) : null;
          if (kept) return [url, kept];
          const res = await fetch(hashed ? new Request(url) : new Request(url, { cache: 'reload' }));
          if (!res.ok) throw new Error('Mangler ' + url + ' (' + res.status + ')');
          return [url, res];
        }),
      );
      const index = responses.find(([url]) => url === BASE + 'index.html');
      // Svarer serveren eller et mellomlager med en eldre side, avbrytes installasjonen og den gamle versjonen blir stående.
      if (index && ENTRY && !(await index[1].clone().text()).includes(ENTRY.slice(BASE.length))) throw new Error('Utdatert index.html');
      const cache = await caches.open(CACHE);
      await Promise.all(responses.map(([url, res]) => cache.put(url, res)));
      // Det som er hentet ved behov før (vri-lyden), blir med når navnet er det samme. Det som ikke finnes, hentes ikke.
      for (const url of KEEP) {
        const kept = await previous(url);
        if (kept) await cache.put(url, kept);
      }
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Så lenge den nye versjonen venter før den ser om siden som ba den ta over, fortsatt finnes (ms). Nettleseren tar selv over når siden er lukket: 23-96 ms i 150 runder på en rask PC (25.11.2026, Chromium 151).
// Ventingen må være lengre enn det, og en treg telefon er ikke målt, så 500 (Wing 25.11.2026). 150, 250 og 500 ms ga alle 0 blanke sider av 50, mot 28 av 50 uten ventingen.
const SKIP_WAIT_MS = 500;

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    const from = event.source && event.source.id;
    // Kan ikke nettleseren si om siden finnes (clients.get mangler, avvises eller svarer ikke), tar den nye versjonen over som før: «Update» skal aldri bli død.
    if (typeof self.clients.get !== 'function') return void self.skipWaiting();
    event.waitUntil(
      new Promise((resolve) => setTimeout(resolve, SKIP_WAIT_MS))
        .then(() => !from || Promise.race([self.clients.get(from), new Promise((resolve) => setTimeout(resolve, 1000, true))]))
        .catch(() => true)
        .then((alive) => void (alive && self.skipWaiting())),
    );
  }
  // Siden spør hvilken startfil denne versjonen har: er det den siden alt kjører, tar den over med en gang, uten omlasting (main.tsx).
  if (event.data === 'entry' && event.ports && event.ports[0]) event.ports[0].postMessage(ENTRY);
  // Forsiden vil vise appen i rammen og spør den nye versjonen som venter, om den kan ta over nå (landing/index.html, nyesteIRammen; Wing 06.12).
  // Den tar over bare når ingen side under BASE er åpen: da lastes ingen annen fane på nytt, og ingen gammel side mister filene sine. Ellers venter forsiden.
  if (event.data === 'ramme' && event.ports && event.ports[0]) {
    const port = event.ports[0];
    // Er denne versjonen den som venter? self.serviceWorker finnes i nyere nettlesere; ellers sendes meldingen bare til reg.waiting (forsiden), så en ventende finnes.
    const venter = self.serviceWorker ? self.serviceWorker.state === 'installed' : !!self.registration.waiting;
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        const apper = list.filter((c) => { try { return new URL(c.url).pathname.startsWith(BASE); } catch (e) { return false; } }).length;
        if (!venter) return void port.postMessage('ikke-ventende');
        if (apper > 0) return void port.postMessage('opptatt');
        self.skipWaiting();
        port.postMessage('tar-over');
      }),
    );
  }
});

// Fra lageret først, ellers fra nettet. Det som hentes, lagres under key til neste gang, også uten nett.
function cachedOrFetched(key, req) {
  return caches.match(key, { cacheName: CACHE }).then(
    (hit) =>
      hit ||
      fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(key, copy));
        }
        return res;
      }),
  );
}

// Bildene til stedene: fra lageret først, ellers fra nettet og så lagret til neste gang, også uten nett. Feiler nettet første gang, feiler henting (appen viser meldingen).
function placeFetched(req) {
  return caches.open(PLACES_CACHE).then((cache) =>
    cache.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.status === 200 && res.type !== 'opaque') cache.put(req, res.clone());
          return res;
        }),
    ),
  );
}

// Siden en adresse viser til, også uten «.html», slik vertene serverer den (/personvern gir personvern.html).
function pageFor(path) {
  if (PAGES.includes(path)) return path;
  if (PAGES.includes(path + '.html')) return path + '.html';
  return null;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === 'navigate') {
    // En side i bygget, for eksempel personvern.html eller lisenser.txt, vises som seg selv.
    const page = pageFor(url.pathname);
    if (page) {
      event.respondWith(cachedOrFetched(page, req));
      return;
    }
    // Alle andre sidebesøk er appen: den lagrede index.html med en gang, uten å vente på nettet. Første gang, uten noe lagret, fra nettet.
    // NETT_FORST_TESTLENKE: nettet først for sidebesøk, bare på testlenken (build/pwa.ts, TEST_BASE).
    const fresh = Promise.race([
      fetch(BASE + 'index.html', { cache: 'no-cache' })
        .then((res) => (res.status === 200 && !res.redirected ? res : null))
        .catch(() => null),
      new Promise((resolve) => setTimeout(() => resolve(null), 3000)),
    ]).catch(() => null);
    event.respondWith(fresh.then((res) => res || caches.match(BASE + 'index.html', { cacheName: CACHE }).then((hit) => hit || fetch(req))));
    return;
  }
  if (url.pathname.startsWith(PLACES_DIR)) {
    event.respondWith(placeFetched(req));
    return;
  }
  // Bare filene i bygget, uten «?», svares fra lageret og lagres. Alt annet går til nettet som om service workeren ikke var der.
  if (url.search || !KNOWN.has(url.pathname)) return;
  event.respondWith(cachedOrFetched(req, req));
});
