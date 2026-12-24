/* Kube – service worker, versjon f4d66d400062 */
const BASE = "/kube-test/play/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + 'f4d66d400062';
const FILES = ["/kube-test/play/index.html","/kube-test/play/manifest.webmanifest","/kube-test/play/icons/icon-192.png","/kube-test/play/icons/maskable-192.png","/kube-test/play/icons/apple-touch-icon.png","/kube-test/play/icons/favicon-32.png","/kube-test/play/assets/AboutSheet-SNEOXBTA.js","/kube-test/play/assets/actions-SoTJTex6.js","/kube-test/play/assets/backup-BzGdlv1a.js","/kube-test/play/assets/bandRoom-pn9MvZ-v.js","/kube-test/play/assets/bests-BYV0W9cv.js","/kube-test/play/assets/board-BOqhJNs0.js","/kube-test/play/assets/challenge-B_vIOGKt.js","/kube-test/play/assets/cheat-CCJtiRxL.css","/kube-test/play/assets/ChunkBoundary-zfeVlzRU.js","/kube-test/play/assets/clouds-QR6qh6j-.webp","/kube-test/play/assets/cockpit-CkafuSbO.js","/kube-test/play/assets/cockpit-Rjz_M8hU.css","/kube-test/play/assets/contract-CPyBdS3W.js","/kube-test/play/assets/controls-BX7yd4Rc.js","/kube-test/play/assets/core-6Fox2abY.js","/kube-test/play/assets/cube-iSAOp81T.js","/kube-test/play/assets/CubesScreen-B0XH4LGq.css","/kube-test/play/assets/CubesScreen-Dls82kop.js","/kube-test/play/assets/debug-e29s2OK3.js","/kube-test/play/assets/dom-2FXj3HYi.js","/kube-test/play/assets/download-CtERMznk.js","/kube-test/play/assets/duel-BNcLNMiq.css","/kube-test/play/assets/duel-CY_OHoYl.js","/kube-test/play/assets/DuelLayers-CMYZccZ4.js","/kube-test/play/assets/earth-BVvKJ2Jf.js","/kube-test/play/assets/earth-CvNxVQs_.webp","/kube-test/play/assets/earthDownload-u53el63Z.js","/kube-test/play/assets/earthLevels-CSK8qppi.js","/kube-test/play/assets/earthTextures-C9ioCSHE.js","/kube-test/play/assets/environment-0AKSZJ6Q.js","/kube-test/play/assets/facelets-CYJmnL7U.js","/kube-test/play/assets/facelets2-B5-L2laf.js","/kube-test/play/assets/FailedBody-DXoSQCpi.js","/kube-test/play/assets/failMailto-Cr95sg-c.js","/kube-test/play/assets/features-D4dUVg3H.js","/kube-test/play/assets/FeedbackSheet-BaqWDMAr.js","/kube-test/play/assets/forest-d9PqNKD-.js","/kube-test/play/assets/frameTime-D-lDBfx6.js","/kube-test/play/assets/gps-CcFEHWeB.css","/kube-test/play/assets/gps-DTai-SE6.js","/kube-test/play/assets/GpsScreen-Bu9OyuAm.css","/kube-test/play/assets/GpsScreen-CJ95tfxI.js","/kube-test/play/assets/GuideCheck-BsikLPg9.js","/kube-test/play/assets/helpShowsEdit-Ciko8dE1.js","/kube-test/play/assets/homePose-Dl5ch30m.js","/kube-test/play/assets/identity-B8QrPm73.js","/kube-test/play/assets/idle-Urq_uY1z.js","/kube-test/play/assets/index-B4tpl0xR.js","/kube-test/play/assets/index-BE8QJHiS.css","/kube-test/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/play/assets/JoinScreen-WUdRCUho.js","/kube-test/play/assets/keyHints-06D0FPgV.js","/kube-test/play/assets/keys-C0WUKiCO.js","/kube-test/play/assets/klipp-DZ0_18mP.js","/kube-test/play/assets/KTX2Loader-BCjs1eJo.js","/kube-test/play/assets/lantern-OoaLGgTy.js","/kube-test/play/assets/layerGhost-D_YE1sUY.js","/kube-test/play/assets/lazyDebug-DAIkcndk.js","/kube-test/play/assets/learn-BvddiEXQ.js","/kube-test/play/assets/leave-r3xOkWb5.js","/kube-test/play/assets/legacyLooks-8Eg-yUMX.js","/kube-test/play/assets/listen-eRfkYB5a.js","/kube-test/play/assets/listName-DkeEyGQ9.js","/kube-test/play/assets/lookColors-DPp3Z3Du.js","/kube-test/play/assets/looks-B9-MhA3m.js","/kube-test/play/assets/marks-DhD57rME.js","/kube-test/play/assets/measure-BsfizGUy.js","/kube-test/play/assets/messages-8TBJ2vrZ.js","/kube-test/play/assets/messages.nb-Dzv_BkNG.js","/kube-test/play/assets/migrations-Qg347x8W.js","/kube-test/play/assets/modeTransition-BJMOx1JU.js","/kube-test/play/assets/moveDir-94zINchM.js","/kube-test/play/assets/MovePad-BAuA56Ya.css","/kube-test/play/assets/MovePad-DN-rkNr_.js","/kube-test/play/assets/MoveSigns-BSx5_hy0.js","/kube-test/play/assets/moveText-BJI-1Pr_.js","/kube-test/play/assets/MyReplay-C9ahk0m6.js","/kube-test/play/assets/name-DEF0HrWG.js","/kube-test/play/assets/nav-DYoiM6D3.js","/kube-test/play/assets/notation-CaTfMHiJ.js","/kube-test/play/assets/ocean-FPx_3zs1.js","/kube-test/play/assets/orientation-BiAhh8qT.js","/kube-test/play/assets/paint-DrdBNBdH.js","/kube-test/play/assets/pending-D7Dzft3h.js","/kube-test/play/assets/phoneBackup-D22fyssG.js","/kube-test/play/assets/place-BPdtecuQ.js","/kube-test/play/assets/placeCache-B--XcW1Y.js","/kube-test/play/assets/plan-BCt_o97H.js","/kube-test/play/assets/PlayHelpRow-BU1iZUtO.js","/kube-test/play/assets/playPlan-BU_WqVlD.js","/kube-test/play/assets/precompile-4D_-pxn_.js","/kube-test/play/assets/prefs-CNxIwf7x.js","/kube-test/play/assets/preload-helper-CrqkzOrV.js","/kube-test/play/assets/ranked-DNM_BAWc.css","/kube-test/play/assets/ranked-z-DBxBzC.js","/kube-test/play/assets/rankedFlow-C3UH6XRA.js","/kube-test/play/assets/RankedScreen-BBX642DP.js","/kube-test/play/assets/rankedSession-BSPIHWyv.js","/kube-test/play/assets/rankedTwo-wMZCwyTp.js","/kube-test/play/assets/react-CFYXFdqO.js","/kube-test/play/assets/realStart-BvhCedu4.js","/kube-test/play/assets/Recipe-CrWcyC6K.js","/kube-test/play/assets/recognize-CCpOZVX9.js","/kube-test/play/assets/reload-1owin3Zd.js","/kube-test/play/assets/replay-qsa6ucFi.js","/kube-test/play/assets/replayDb-C6U2CxT7.js","/kube-test/play/assets/replayLog-Kyws5OLp.js","/kube-test/play/assets/replays-DXGNEFfw.js","/kube-test/play/assets/reveal-DnvcklKC.js","/kube-test/play/assets/revealState-CUNmx4nV.js","/kube-test/play/assets/rewards-D1NMG7eq.js","/kube-test/play/assets/rewardsData-A6vNDURy.js","/kube-test/play/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/play/assets/roundFlow-C_XOgGRa.js","/kube-test/play/assets/roundMachine-C-0dMnXu.js","/kube-test/play/assets/rounds-Bk2NBpDt.js","/kube-test/play/assets/RoundScreen-C_u3wkk_.css","/kube-test/play/assets/RoundScreen-DxFOCUDC.js","/kube-test/play/assets/roundView-L6oTi4OV.js","/kube-test/play/assets/rules-DJUn4HCk.js","/kube-test/play/assets/rules2-ORYavFMz.js","/kube-test/play/assets/saved-Bs529oWY.js","/kube-test/play/assets/Say-BCpBY1FY.js","/kube-test/play/assets/ScanExperience-BGcci13w.js","/kube-test/play/assets/scanHost-9vhr5cs2.js","/kube-test/play/assets/ScanScreen-Ckldc_An.css","/kube-test/play/assets/ScanScreen-DE2Luym3.js","/kube-test/play/assets/scene-D1BpCpJg.js","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/play/assets/scrambler-17cCyJC_.js","/kube-test/play/assets/scrambler.worker-BNjCPu-8.js","/kube-test/play/assets/ScrambleSheet-C75w0tNV.js","/kube-test/play/assets/ScramblesSheet-BwiRUHHF.js","/kube-test/play/assets/ScrambleSteps-CEsG5X7A.js","/kube-test/play/assets/ScrambleSteps-DLe-v5hq.css","/kube-test/play/assets/ScrambleView-DxY-J-fL.js","/kube-test/play/assets/sea-KcSBlHem.webp","/kube-test/play/assets/SettingsSheet-DFpScz5f.js","/kube-test/play/assets/shareCard-ByDkx8hU.js","/kube-test/play/assets/ShareSheet-B-HSvira.js","/kube-test/play/assets/ShareSheet-D_a5F9BZ.css","/kube-test/play/assets/SheetHost-CEI9Ce7j.js","/kube-test/play/assets/Sheets-BOQIWyM7.js","/kube-test/play/assets/shell-B7K56IN6.js","/kube-test/play/assets/size2-C3Iie6_X.js","/kube-test/play/assets/sky-B7OsdqRY.js","/kube-test/play/assets/SkyRecords-BlbD_xNB.css","/kube-test/play/assets/SkyRecords-BSzVuo9s.js","/kube-test/play/assets/slices-BmaEEM2j.js","/kube-test/play/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube-test/play/assets/SmartCubeMount-D1Hnqt02.js","/kube-test/play/assets/smartLinked-B92guKoB.js","/kube-test/play/assets/SmartOffer-zUExxZYc.js","/kube-test/play/assets/SmartOffer-_wKVaoWi.css","/kube-test/play/assets/smartReady-RntSXVxu.js","/kube-test/play/assets/snapshot-BslVgMB3.js","/kube-test/play/assets/solves-BdrLfcGR.js","/kube-test/play/assets/SolveSheet-DARyLGXF.js","/kube-test/play/assets/soundClipsPlayer-DYrN23SQ.js","/kube-test/play/assets/stein-atlas-DIHe4h0B.webp","/kube-test/play/assets/stein-BG-hc_Rx.js","/kube-test/play/assets/stopt-CsRbBk4o.js","/kube-test/play/assets/store-ByRzb6xm.js","/kube-test/play/assets/store-DoP-5_BL.js","/kube-test/play/assets/store-ik5Tu2b3.js","/kube-test/play/assets/studioRig-DSd5em_8.js","/kube-test/play/assets/t-Dk1WmIPs.js","/kube-test/play/assets/terrain.worker-CqBzxqHc.js","/kube-test/play/assets/terrainCache-h8bL-JIo.js","/kube-test/play/assets/text-B4L2Ol38.js","/kube-test/play/assets/text-CZc8GXLF.js","/kube-test/play/assets/text-DCwwvpXN.js","/kube-test/play/assets/three-D-43MJy7.js","/kube-test/play/assets/Toasts-D1eQzDwi.css","/kube-test/play/assets/Toasts-UF9zRLTQ.js","/kube-test/play/assets/tokens-CgVohT2h.js","/kube-test/play/assets/viewControl-D-sOffU8.js","/kube-test/play/assets/WatchLayer-Dca0_Gxg.css","/kube-test/play/assets/WatchLayer-D_qB_Ut9.js","/kube-test/play/assets/wipeFlow-CSW8Kxj_.js","/kube-test/play/assets/wiping-C43ZGAKh.js","/kube-test/play/assets/World-BDb-Bu87.js","/kube-test/play/assets/World-qWuyQixY.css","/kube-test/play/assets/WorldLeagues-BN8qAyrQ.js","/kube-test/play/assets/WorldLeagues-Cakuxjie.css","/kube-test/play/assets/WorldLink-h3H3sxhF.js","/kube-test/play/assets/worldModel-BbQQdIjy.js","/kube-test/play/assets/worldNav-Df8Fq8rr.js","/kube-test/play/assets/WorldWatch-BQNKNk_k.js","/kube-test/play/icons/monochrome-432.png","/kube-test/play/leaderboard-rules.html","/kube-test/play/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/kube-test/play/leaderboard-rules.html","/kube-test/play/lisenser.txt","/kube-test/play/privacy.html","/kube-test/play/terms.html"];
const ENTRY = "/kube-test/play/assets/index-B4tpl0xR.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/kube-test/play/assets/AboutSheet-SNEOXBTA.js","/kube-test/play/assets/ChunkBoundary-zfeVlzRU.js","/kube-test/play/assets/CubesScreen-B0XH4LGq.css","/kube-test/play/assets/CubesScreen-Dls82kop.js","/kube-test/play/assets/DuelLayers-CMYZccZ4.js","/kube-test/play/assets/FailedBody-DXoSQCpi.js","/kube-test/play/assets/FeedbackSheet-BaqWDMAr.js","/kube-test/play/assets/GpsScreen-Bu9OyuAm.css","/kube-test/play/assets/GpsScreen-CJ95tfxI.js","/kube-test/play/assets/GuideCheck-BsikLPg9.js","/kube-test/play/assets/JoinScreen-WUdRCUho.js","/kube-test/play/assets/KTX2Loader-BCjs1eJo.js","/kube-test/play/assets/MovePad-BAuA56Ya.css","/kube-test/play/assets/MovePad-DN-rkNr_.js","/kube-test/play/assets/MoveSigns-BSx5_hy0.js","/kube-test/play/assets/MyReplay-C9ahk0m6.js","/kube-test/play/assets/PlayHelpRow-BU1iZUtO.js","/kube-test/play/assets/RankedScreen-BBX642DP.js","/kube-test/play/assets/Recipe-CrWcyC6K.js","/kube-test/play/assets/RoundScreen-C_u3wkk_.css","/kube-test/play/assets/RoundScreen-DxFOCUDC.js","/kube-test/play/assets/Say-BCpBY1FY.js","/kube-test/play/assets/ScanExperience-BGcci13w.js","/kube-test/play/assets/ScanScreen-Ckldc_An.css","/kube-test/play/assets/ScanScreen-DE2Luym3.js","/kube-test/play/assets/ScrambleSheet-C75w0tNV.js","/kube-test/play/assets/ScrambleSteps-CEsG5X7A.js","/kube-test/play/assets/ScrambleSteps-DLe-v5hq.css","/kube-test/play/assets/ScrambleView-DxY-J-fL.js","/kube-test/play/assets/ScramblesSheet-BwiRUHHF.js","/kube-test/play/assets/SettingsSheet-DFpScz5f.js","/kube-test/play/assets/ShareSheet-B-HSvira.js","/kube-test/play/assets/ShareSheet-D_a5F9BZ.css","/kube-test/play/assets/SheetHost-CEI9Ce7j.js","/kube-test/play/assets/Sheets-BOQIWyM7.js","/kube-test/play/assets/SkyRecords-BSzVuo9s.js","/kube-test/play/assets/SkyRecords-BlbD_xNB.css","/kube-test/play/assets/SmartCubeMount-Bq2Mw8VQ.css","/kube-test/play/assets/SmartCubeMount-D1Hnqt02.js","/kube-test/play/assets/SmartOffer-_wKVaoWi.css","/kube-test/play/assets/SmartOffer-zUExxZYc.js","/kube-test/play/assets/SolveSheet-DARyLGXF.js","/kube-test/play/assets/Toasts-D1eQzDwi.css","/kube-test/play/assets/Toasts-UF9zRLTQ.js","/kube-test/play/assets/WatchLayer-D_qB_Ut9.js","/kube-test/play/assets/WatchLayer-Dca0_Gxg.css","/kube-test/play/assets/World-BDb-Bu87.js","/kube-test/play/assets/World-qWuyQixY.css","/kube-test/play/assets/WorldLeagues-BN8qAyrQ.js","/kube-test/play/assets/WorldLeagues-Cakuxjie.css","/kube-test/play/assets/WorldLink-h3H3sxhF.js","/kube-test/play/assets/WorldWatch-BQNKNk_k.js","/kube-test/play/assets/actions-SoTJTex6.js","/kube-test/play/assets/backup-BzGdlv1a.js","/kube-test/play/assets/bandRoom-pn9MvZ-v.js","/kube-test/play/assets/bests-BYV0W9cv.js","/kube-test/play/assets/board-BOqhJNs0.js","/kube-test/play/assets/challenge-B_vIOGKt.js","/kube-test/play/assets/cheat-CCJtiRxL.css","/kube-test/play/assets/clouds-QR6qh6j-.webp","/kube-test/play/assets/cockpit-CkafuSbO.js","/kube-test/play/assets/cockpit-Rjz_M8hU.css","/kube-test/play/assets/contract-CPyBdS3W.js","/kube-test/play/assets/controls-BX7yd4Rc.js","/kube-test/play/assets/core-6Fox2abY.js","/kube-test/play/assets/cube-iSAOp81T.js","/kube-test/play/assets/debug-e29s2OK3.js","/kube-test/play/assets/dom-2FXj3HYi.js","/kube-test/play/assets/download-CtERMznk.js","/kube-test/play/assets/duel-BNcLNMiq.css","/kube-test/play/assets/duel-CY_OHoYl.js","/kube-test/play/assets/earth-BVvKJ2Jf.js","/kube-test/play/assets/earth-CvNxVQs_.webp","/kube-test/play/assets/earthDownload-u53el63Z.js","/kube-test/play/assets/earthLevels-CSK8qppi.js","/kube-test/play/assets/earthTextures-C9ioCSHE.js","/kube-test/play/assets/environment-0AKSZJ6Q.js","/kube-test/play/assets/facelets-CYJmnL7U.js","/kube-test/play/assets/facelets2-B5-L2laf.js","/kube-test/play/assets/failMailto-Cr95sg-c.js","/kube-test/play/assets/features-D4dUVg3H.js","/kube-test/play/assets/forest-d9PqNKD-.js","/kube-test/play/assets/frameTime-D-lDBfx6.js","/kube-test/play/assets/gps-CcFEHWeB.css","/kube-test/play/assets/gps-DTai-SE6.js","/kube-test/play/assets/helpShowsEdit-Ciko8dE1.js","/kube-test/play/assets/homePose-Dl5ch30m.js","/kube-test/play/assets/identity-B8QrPm73.js","/kube-test/play/assets/idle-Urq_uY1z.js","/kube-test/play/assets/index-B4tpl0xR.js","/kube-test/play/assets/index-BE8QJHiS.css","/kube-test/play/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/kube-test/play/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/kube-test/play/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/kube-test/play/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/kube-test/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/kube-test/play/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/kube-test/play/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/kube-test/play/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/kube-test/play/assets/keyHints-06D0FPgV.js","/kube-test/play/assets/keys-C0WUKiCO.js","/kube-test/play/assets/klipp-DZ0_18mP.js","/kube-test/play/assets/kubelyd-CEjb4k5i.wav","/kube-test/play/assets/lantern-OoaLGgTy.js","/kube-test/play/assets/layerGhost-D_YE1sUY.js","/kube-test/play/assets/lazyDebug-DAIkcndk.js","/kube-test/play/assets/learn-BvddiEXQ.js","/kube-test/play/assets/leave-r3xOkWb5.js","/kube-test/play/assets/legacyLooks-8Eg-yUMX.js","/kube-test/play/assets/listName-DkeEyGQ9.js","/kube-test/play/assets/listen-eRfkYB5a.js","/kube-test/play/assets/lookColors-DPp3Z3Du.js","/kube-test/play/assets/looks-B9-MhA3m.js","/kube-test/play/assets/marks-DhD57rME.js","/kube-test/play/assets/measure-BsfizGUy.js","/kube-test/play/assets/messages-8TBJ2vrZ.js","/kube-test/play/assets/messages.nb-Dzv_BkNG.js","/kube-test/play/assets/migrations-Qg347x8W.js","/kube-test/play/assets/modeTransition-BJMOx1JU.js","/kube-test/play/assets/moveDir-94zINchM.js","/kube-test/play/assets/moveText-BJI-1Pr_.js","/kube-test/play/assets/name-DEF0HrWG.js","/kube-test/play/assets/nav-DYoiM6D3.js","/kube-test/play/assets/notation-CaTfMHiJ.js","/kube-test/play/assets/ocean-FPx_3zs1.js","/kube-test/play/assets/orientation-BiAhh8qT.js","/kube-test/play/assets/paint-DrdBNBdH.js","/kube-test/play/assets/pending-D7Dzft3h.js","/kube-test/play/assets/phoneBackup-D22fyssG.js","/kube-test/play/assets/place-BPdtecuQ.js","/kube-test/play/assets/placeCache-B--XcW1Y.js","/kube-test/play/assets/plan-BCt_o97H.js","/kube-test/play/assets/playPlan-BU_WqVlD.js","/kube-test/play/assets/precompile-4D_-pxn_.js","/kube-test/play/assets/prefs-CNxIwf7x.js","/kube-test/play/assets/preload-helper-CrqkzOrV.js","/kube-test/play/assets/ranked-DNM_BAWc.css","/kube-test/play/assets/ranked-z-DBxBzC.js","/kube-test/play/assets/rankedFlow-C3UH6XRA.js","/kube-test/play/assets/rankedSession-BSPIHWyv.js","/kube-test/play/assets/rankedTwo-wMZCwyTp.js","/kube-test/play/assets/react-CFYXFdqO.js","/kube-test/play/assets/realStart-BvhCedu4.js","/kube-test/play/assets/recognize-CCpOZVX9.js","/kube-test/play/assets/reload-1owin3Zd.js","/kube-test/play/assets/replay-qsa6ucFi.js","/kube-test/play/assets/replayDb-C6U2CxT7.js","/kube-test/play/assets/replayLog-Kyws5OLp.js","/kube-test/play/assets/replays-DXGNEFfw.js","/kube-test/play/assets/reveal-DnvcklKC.js","/kube-test/play/assets/revealState-CUNmx4nV.js","/kube-test/play/assets/rewards-D1NMG7eq.js","/kube-test/play/assets/rewardsData-A6vNDURy.js","/kube-test/play/assets/rolldown-runtime-XKyaHtl9.js","/kube-test/play/assets/roundFlow-C_XOgGRa.js","/kube-test/play/assets/roundMachine-C-0dMnXu.js","/kube-test/play/assets/roundView-L6oTi4OV.js","/kube-test/play/assets/rounds-Bk2NBpDt.js","/kube-test/play/assets/rules-DJUn4HCk.js","/kube-test/play/assets/rules2-ORYavFMz.js","/kube-test/play/assets/saved-Bs529oWY.js","/kube-test/play/assets/scanHost-9vhr5cs2.js","/kube-test/play/assets/scene-D1BpCpJg.js","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/kube-test/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/kube-test/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/kube-test/play/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/kube-test/play/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/kube-test/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/kube-test/play/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/kube-test/play/assets/scrambler-17cCyJC_.js","/kube-test/play/assets/scrambler.worker-BNjCPu-8.js","/kube-test/play/assets/sea-KcSBlHem.webp","/kube-test/play/assets/shareCard-ByDkx8hU.js","/kube-test/play/assets/shell-B7K56IN6.js","/kube-test/play/assets/size2-C3Iie6_X.js","/kube-test/play/assets/sky-B7OsdqRY.js","/kube-test/play/assets/slices-BmaEEM2j.js","/kube-test/play/assets/smartLinked-B92guKoB.js","/kube-test/play/assets/smartReady-RntSXVxu.js","/kube-test/play/assets/snapshot-BslVgMB3.js","/kube-test/play/assets/solves-BdrLfcGR.js","/kube-test/play/assets/soundClipsPlayer-DYrN23SQ.js","/kube-test/play/assets/stein-BG-hc_Rx.js","/kube-test/play/assets/stein-atlas-DIHe4h0B.webp","/kube-test/play/assets/stopt-CsRbBk4o.js","/kube-test/play/assets/store-ByRzb6xm.js","/kube-test/play/assets/store-DoP-5_BL.js","/kube-test/play/assets/store-ik5Tu2b3.js","/kube-test/play/assets/studioRig-DSd5em_8.js","/kube-test/play/assets/t-Dk1WmIPs.js","/kube-test/play/assets/terrain.worker-CqBzxqHc.js","/kube-test/play/assets/terrainCache-h8bL-JIo.js","/kube-test/play/assets/text-B4L2Ol38.js","/kube-test/play/assets/text-CZc8GXLF.js","/kube-test/play/assets/text-DCwwvpXN.js","/kube-test/play/assets/three-D-43MJy7.js","/kube-test/play/assets/tokens-CgVohT2h.js","/kube-test/play/assets/viewControl-D-sOffU8.js","/kube-test/play/assets/wipeFlow-CSW8Kxj_.js","/kube-test/play/assets/wiping-C43ZGAKh.js","/kube-test/play/assets/worldModel-BbQQdIjy.js","/kube-test/play/assets/worldNav-Df8Fq8rr.js","/kube-test/play/icons/apple-touch-icon.png","/kube-test/play/icons/favicon-32.png","/kube-test/play/icons/favicon-64.png","/kube-test/play/icons/icon-1024.png","/kube-test/play/icons/icon-192.png","/kube-test/play/icons/icon-512.png","/kube-test/play/icons/maskable-192.png","/kube-test/play/icons/maskable-512.png","/kube-test/play/icons/monochrome-432.png","/kube-test/play/index.html","/kube-test/play/leaderboard-rules.html","/kube-test/play/lisenser.txt","/kube-test/play/manifest.webmanifest","/kube-test/play/privacy.html","/kube-test/play/screenshots/bred.jpg","/kube-test/play/screenshots/telefon.jpg","/kube-test/play/splash/splash-1125x2436.png","/kube-test/play/splash/splash-1170x2532.png","/kube-test/play/splash/splash-1179x2556.png","/kube-test/play/splash/splash-1206x2622.png","/kube-test/play/splash/splash-1284x2778.png","/kube-test/play/splash/splash-1290x2796.png","/kube-test/play/splash/splash-1320x2868.png","/kube-test/play/splash/splash-750x1334.png","/kube-test/play/splash/splash-828x1792.png","/kube-test/play/terms.html"]);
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
