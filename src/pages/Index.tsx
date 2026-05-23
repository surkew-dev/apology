import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Particles } from "@/components/story/Particles";
import { CursorGlow } from "@/components/story/CursorGlow";
import { MuteButton } from "@/components/story/MuteButton";
import { SceneOpeningLetter } from "@/components/story/scenes/SceneOpeningLetter";
import { Scene1 } from "@/components/story/scenes/Scene1";
import { Scene2 } from "@/components/story/scenes/Scene2";
import { Scene3 } from "@/components/story/scenes/Scene3";
import { Scene4 } from "@/components/story/scenes/Scene4";
import { SceneFakeChoice } from "@/components/story/scenes/SceneFakeChoice";
import { Scene5 } from "@/components/story/scenes/Scene5";
import { SceneNameEverywhere } from "@/components/story/scenes/SceneNameEverywhere";
import { SceneTypingChat } from "@/components/story/scenes/SceneTypingChat";
import { SceneFreeze } from "@/components/story/scenes/SceneFreeze";
import { SceneThingsILove } from "@/components/story/scenes/SceneThingsILove";
import { SceneGlitchEmotion } from "@/components/story/scenes/SceneGlitchEmotion";
import { SceneRewindMemory } from "@/components/story/scenes/SceneRewindMemory";
import { SceneConstellationDraw } from "@/components/story/scenes/SceneConstellationDraw";
import { SceneLetterReveal } from "@/components/story/scenes/SceneLetterReveal";
import { ScenePromise } from "@/components/story/scenes/ScenePromise";
import { SceneWishingStars } from "@/components/story/scenes/SceneWishingStars";
import { SceneCountdown } from "@/components/story/scenes/SceneCountdown";
import { SceneFakeEnding } from "@/components/story/scenes/SceneFakeEnding";
import { SceneFinalSilence } from "@/components/story/scenes/SceneFinalSilence";
import { HiddenSurprises } from "@/components/story/scenes/HiddenSurprises";
import { SceneSolarSystem } from "@/components/story/scenes/SceneSolarSystem";
import { SceneEverythingStops } from "@/components/story/scenes/SceneEverythingStops";
import { SceneWhySmiling } from "@/components/story/scenes/SceneWhySmiling";
import { SceneGravityWords } from "@/components/story/scenes/SceneGravityWords";
import { SceneQuietLight } from "@/components/story/scenes/SceneQuietLight";
import { SceneUnsaidWords } from "@/components/story/scenes/SceneUnsaidWords";
import { SceneParallelWorlds } from "@/components/story/scenes/SceneParallelWorlds";
import { SceneInvisibleThread } from "@/components/story/scenes/SceneInvisibleThread";
import { SceneFirstAndLast } from "@/components/story/scenes/SceneFirstAndLast";
import { ScenePuzzlePieces } from "@/components/story/scenes/ScenePuzzlePieces";
import { SceneHeartRadar } from "@/components/story/scenes/SceneHeartRadar";
import { SceneTheRealYou } from "@/components/story/scenes/SceneTheRealYou";
import { SceneHeartbeat } from "@/components/story/scenes/SceneHeartbeat";
import { SceneMissYou } from "@/components/story/scenes/SceneMissYou";
import { SceneIfYouEverDoubt } from "@/components/story/scenes/SceneIfYouEverDoubt";
import { SceneSlowDance } from "@/components/story/scenes/SceneSlowDance";
import { ScenePhoneNotification } from "@/components/story/scenes/ScenePhoneNotification";
import { SceneThingsYouDontSee } from "@/components/story/scenes/SceneThingsYouDontSee";
import { SceneTimeWithYou } from "@/components/story/scenes/SceneTimeWithYou";
import { SceneOneDay } from "@/components/story/scenes/SceneOneDay";
import { SceneIWroteThisFor } from "@/components/story/scenes/SceneIWroteThisFor";
import { SceneWordCloud } from "@/components/story/scenes/SceneWordCloud";
import { SceneBreathWithMe } from "@/components/story/scenes/SceneBreathWithMe";
import { SceneStarMap } from "@/components/story/scenes/SceneStarMap";
import { SceneRipple } from "@/components/story/scenes/SceneRipple";
import { SceneTimeline } from "@/components/story/scenes/SceneTimeline";
import { SceneFillTheBlank } from "@/components/story/scenes/SceneFillTheBlank";
import { SceneVoicemail } from "@/components/story/scenes/SceneVoicemail";
import { SceneScratchReveal } from "@/components/story/scenes/SceneScratchReveal";
import { SceneColorOfYou } from "@/components/story/scenes/SceneColorOfYou";
import { SceneSearchBar } from "@/components/story/scenes/SceneSearchBar";
import { SceneWrapped } from "@/components/story/scenes/SceneWrapped";
import { ScenePolaroids } from "@/components/story/scenes/ScenePolaroids";
import { SceneFortuneCookie } from "@/components/story/scenes/SceneFortuneCookie";
import { SceneLockScreen } from "@/components/story/scenes/SceneLockScreen";
import { SceneReceipt } from "@/components/story/scenes/SceneReceipt";
import { SceneDictionaryEntry } from "@/components/story/scenes/SceneDictionaryEntry";
import { SceneGlitchMemory } from "@/components/story/scenes/SceneGlitchMemory";
import { SceneHeartbeatSync } from "@/components/story/scenes/SceneHeartbeatSync";
import { SceneFeelingsVortex } from "@/components/story/scenes/SceneFeelingsVortex";
import { SceneTimestampMemory } from "@/components/story/scenes/SceneTimestampMemory";
import { SceneBlackHoleLove } from "@/components/story/scenes/SceneBlackHoleLove";
import { SceneWeatherReport } from "@/components/story/scenes/SceneWeatherReport";
import { SceneOpenLetter } from "@/components/story/scenes/SceneOpenLetter";
import { SceneBottleMessage } from "@/components/story/scenes/SceneBottleMessage";
import { SceneNeonSign } from "@/components/story/scenes/SceneNeonSign";
import { SceneMapPin } from "@/components/story/scenes/SceneMapPin";
import { SceneMirrorAffirmations } from "@/components/story/scenes/SceneMirrorAffirmations";
import { SceneChalkboard } from "@/components/story/scenes/SceneChalkboard";
import { SceneRadioStation } from "@/components/story/scenes/SceneRadioStation";
import { SceneStickyNotes } from "@/components/story/scenes/SceneStickyNotes";
import { SceneSnowGlobe } from "@/components/story/scenes/SceneSnowGlobe";
import { SceneBookmarks } from "@/components/story/scenes/SceneBookmarks";
import { SceneZoomingOut } from "@/components/story/scenes/SceneZoomingOut";
import { SceneFilmStrip } from "@/components/story/scenes/SceneFilmStrip";
import { SceneHourglass } from "@/components/story/scenes/SceneHourglass";
import { SceneSkyMessage } from "@/components/story/scenes/SceneSkyMessage";
import { SceneItSOkayToLeave } from "@/components/story/scenes/SceneItSOkayToLeave";
import { SceneYouDontHaveToBeOkay } from "@/components/story/scenes/SceneYouDontHaveToBeOkay";
import { SceneIWillNotLeave } from "@/components/story/scenes/SceneIWillNotLeave";
import { SceneHealingIsNotLinear } from "@/components/story/scenes/SceneHealingIsNotLinear";
import { SceneWhatIActuallyWant } from "@/components/story/scenes/SceneWhatIActuallyWant";
import { SceneThoughtsAtNight } from "@/components/story/scenes/SceneThoughtsAtNight";
import { SceneYouCanRestHere } from "@/components/story/scenes/SceneYouCanRestHere";
import { SceneNewEnding } from "@/components/story/scenes/SceneNewEnding";
import { SceneSameMoon } from "@/components/story/scenes/SceneSameMoon";
import { SceneRainWindow } from "@/components/story/scenes/SceneRainWindow";
import { SceneCandleFlame } from "@/components/story/scenes/SceneCandleFlame";
import { SceneSharedPlaylist } from "@/components/story/scenes/SceneSharedPlaylist";
import { ScenePassedNote } from "@/components/story/scenes/ScenePassedNote";
import { SceneFirstImpression } from "@/components/story/scenes/SceneFirstImpression";
import { SceneIfICouldSay } from "@/components/story/scenes/SceneIfICouldSay";
import { SceneRooftop } from "@/components/story/scenes/SceneRooftop";
import { SceneLastMessage } from "@/components/story/scenes/SceneLastMessage";
import { SceneParticleHeart } from "@/components/story/scenes/SceneParticleHeart";
import { SceneUniverseBorn } from "@/components/story/scenes/SceneUniverseBorn";
import { SceneHandwriting } from "@/components/story/scenes/SceneHandwriting";
import { SceneCinematicFinale } from "@/components/story/scenes/SceneCinematicFinale";
import { SceneAuroraMessage } from "@/components/story/scenes/SceneAuroraMessage";
import { SceneZakhoCity } from "@/components/story/scenes/SceneZakhoCity";
import { SceneGreenEyes } from "@/components/story/scenes/SceneGreenEyes";
import { ScenePaperCrane } from "@/components/story/scenes/ScenePaperCrane";
import { ScenePetals } from "@/components/story/scenes/ScenePetals";
import { SceneNightWindow } from "@/components/story/scenes/SceneNightWindow";
import { SceneFireflies } from "@/components/story/scenes/SceneFireflies";
import { SceneOceanDistance } from "@/components/story/scenes/SceneOceanDistance";
import { SceneHerAnswer } from "@/components/story/scenes/SceneHerAnswer";
import { useBackgroundMusic } from "@/hooks/useBackgroundMusic";
 
type TransitionType = "fade" | "zoom-down";
 
interface SceneEntry {
  component: React.ComponentType<{ onComplete: () => void }>;
  transition?: TransitionType;
  // lockTap: scene won't advance on tap — it must call onComplete itself
  lockTap?: boolean;
}
 
const SCENES: SceneEntry[] = [
  { component: SceneOpeningLetter, lockTap: true }, // opening letter — reads slow, no skip
  { component: Scene1 },
  { component: Scene2 },
  { component: Scene3, transition: "zoom-down" },
  { component: SceneWhySmiling },
  { component: Scene4 },
  { component: SceneHeartbeat },
  { component: SceneSearchBar },
  { component: SceneWeatherReport },
  { component: SceneChalkboard },
  { component: SceneFakeChoice, lockTap: true },
  { component: Scene5 },
  { component: SceneNameEverywhere },
  { component: SceneRainWindow },                 // ★ rain on window — she's his favourite weather
  { component: ScenePhoneNotification },
  { component: SceneLockScreen },
  { component: SceneTimestampMemory },
  { component: SceneLastMessage },                // ★ late night chat ending with just "you."
  { component: SceneEverythingStops },
  { component: SceneColorOfYou },
  { component: SceneRadioStation },
  { component: SceneWordCloud },
  { component: SceneDictionaryEntry },
  { component: SceneNeonSign },
  { component: SceneSharedPlaylist },             // ★ playlist of songs that remind him of her
  { component: SceneTypingChat },
  { component: SceneFreeze },
  { component: SceneThingsILove },
  { component: SceneFillTheBlank },
  { component: SceneStickyNotes },
  { component: SceneTheRealYou },
  { component: SceneIfICouldSay },                // ★ what he tried to say vs what he actually meant
  { component: SceneHeartbeatSync },
  { component: SceneBreathWithMe, lockTap: true },
  { component: SceneGravityWords },
  { component: SceneThingsYouDontSee },
  { component: SceneRewindMemory, transition: "zoom-down" },
  { component: SceneFilmStrip },
  { component: ScenePolaroids },
  { component: ScenePassedNote },                 // ★ folded note — a handwritten confession
  { component: SceneMissYou },
  { component: SceneVoicemail },
  { component: SceneGlitchMemory },
  { component: SceneGlitchEmotion },
               // ★ call drops — he always calls back
  { component: SceneRipple, lockTap: true },
  { component: SceneUnsaidWords },
  { component: SceneOpenLetter },
  { component: SceneInvisibleThread },
  { component: SceneTimeline },
  { component: SceneMapPin },
  { component: SceneZakhoCity },                   // ★ Zakho city — the city that shaped her
  { component: SceneGreenEyes, lockTap: true },    // ★ Green eyes — interactive canvas eye
  { component: ScenePaperCrane },                  // ★ Paper crane flying across the distance
  { component: ScenePetals },                      // ★ Petals falling and spelling ERIVAN
  { component: SceneFireflies },                   // ★ Two fireflies finding each other
  { component: SceneFirstImpression },            // ★ first thought vs now — the more I know you
  { component: SceneHeartRadar },
  { component: SceneFeelingsVortex },
  { component: SceneSolarSystem },
  { component: SceneZoomingOut },
  { component: SceneTimeWithYou },
  { component: SceneConstellationDraw },
  { component: SceneStarMap },
  { component: SceneSameMoon },                   // ★ two silhouettes, same moon, same feeling
  { component: SceneBlackHoleLove },
  { component: SceneParallelWorlds },
  { component: ScenePuzzlePieces },
  { component: SceneIfYouEverDoubt },
  { component: SceneMirrorAffirmations },
  { component: SceneQuietLight },

  { component: SceneBookmarks },
  { component: SceneOneDay },
  { component: SceneWrapped },
  { component: SceneSlowDance },
  { component: SceneScratchReveal, lockTap: true },
  { component: SceneBottleMessage },
  { component: SceneSnowGlobe },
  { component: SceneCandleFlame },                // ★ flame blows out, relights — feelings return
  { component: SceneRooftop },                    // ★ city rooftop at night — just us, just there
  { component: SceneFirstAndLast, transition: "zoom-down" },
  { component: SceneLetterReveal, transition: "zoom-down" },
  { component: SceneReceipt },
  { component: SceneIWroteThisFor },
  { component: SceneHourglass },
  { component: SceneFortuneCookie },
  { component: ScenePromise },
  { component: SceneSkyMessage },
  { component: SceneWishingStars },
  // — the jaw-dropping finale —
  { component: SceneParticleHeart, lockTap: true },  // ★★★ canvas particles → heart
  { component: SceneUniverseBorn, lockTap: true },   // ★★★ canvas big bang
  { component: SceneHandwriting, lockTap: true },    // ★★★ live handwriting on notebook
  { component: SceneAuroraMessage, lockTap: true },  // ★★★ canvas aurora borealis
  { component: SceneCinematicFinale, lockTap: true },// ★★★ cinematic credit roll
  // — healing arc —
  { component: SceneItSOkayToLeave },
  { component: SceneYouDontHaveToBeOkay },
  { component: SceneThoughtsAtNight },
  { component: SceneIWillNotLeave },
  { component: SceneHealingIsNotLinear },
  { component: SceneWhatIActuallyWant },
  { component: SceneYouCanRestHere },
  { component: SceneNewEnding },
  { component: SceneOceanDistance },              // ★ Message in a bottle crossing the ocean
  { component: SceneNightWindow },                 // ★ Rainy window with city lights + heart                 // ★ Phone glowing in dark — she replies
  { component: SceneFakeEnding },
  { component: SceneFinalSilence },
  { component: SceneHerAnswer, lockTap: true },  // ★★★ Her answer — she writes back
];
 
const Index = () => {
  const [currentScene, setCurrentScene] = useState(0);
  const [finished, setFinished] = useState(false);
  const { muted, toggle, start } = useBackgroundMusic();
  const interactedRef = useRef(false);
 
  // Single source of truth: a ref that is SYNCHRONOUSLY updated
  // before any setState call, so no tap can slip through the gap.
  const lockedRef = useRef(false);
 
  const goNext = useCallback(() => {
    // Hard lock — synchronously checked and set
    if (lockedRef.current) return;
    lockedRef.current = true;
 
    setCurrentScene(prev => {
      if (prev >= SCENES.length - 1) {
        setFinished(true);
        // Keep locked forever once finished
        return prev;
      }
      // Unlock after transition completes
      setTimeout(() => { lockedRef.current = false; }, 900);
      return prev + 1;
    });
  }, []);
 
  // Start music on first interaction
  useEffect(() => {
    const handler = () => {
      if (!interactedRef.current) {
        interactedRef.current = true;
        start();
      }
    };
    window.addEventListener("click", handler, { once: true });
    window.addEventListener("touchstart", handler, { once: true });
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [start]);
 
  // Lock tap for 1.2s every time the scene changes (prevents accidental skip on load)
  useEffect(() => {
    lockedRef.current = true;
    const t = setTimeout(() => { lockedRef.current = false; }, 1200);
    return () => clearTimeout(t);
  }, [currentScene]);
 
  const entry = SCENES[currentScene] ?? SCENES[SCENES.length - 1];
  const CurrentSceneComponent = entry.component;
  const transitionType = entry.transition ?? "fade";
  const lockTap = entry.lockTap ?? false;
 
  const variants = transitionType === "zoom-down"
    ? {
        initial: { opacity: 0, scale: 1.8, y: -100 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.5, y: 100 },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };
 
  const handleClick = useCallback(() => {
    if (lockTap) return; // scene controls its own advance
    goNext();
  }, [lockTap, goNext]);
 
  return (
    <div
      className="fixed inset-0 overflow-hidden bg-background"
      onClick={handleClick}
      style={{ cursor: lockTap ? "default" : "pointer" }}
    >
      <CursorGlow />
      <Particles count={25} intensity={1} />
      <MuteButton muted={muted} onToggle={toggle} />
 
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <CurrentSceneComponent onComplete={goNext} />
        </motion.div>
      </AnimatePresence>
 
      {finished && <HiddenSurprises />}
 
      {!finished && !lockTap && (
        <motion.p
          key={currentScene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 5 }}
          className="fixed bottom-4 left-0 right-0 text-center text-xs font-body text-muted-foreground z-20 pointer-events-none"
        >
          tap anywhere to continue
        </motion.p>
      )}
    </div>
  );
};
 
export default Index;
 