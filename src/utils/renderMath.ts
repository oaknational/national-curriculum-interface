import "server-only";
import Sre from "mathjax-full/js/a11y/sre";

import {
  convertToMathML,
  convertToSvg,
  stripDisplayDelimiters,
} from "@/utils/mathjax";
import type { RenderedMath } from "@/utils/portableText";

// Build time only. See "Maths (MathJax)" in the README.

let speechEngineReady: Promise<void> | undefined;

function loadSpeechEngine() {
  speechEngineReady ??= Sre.setupEngine({
    domain: "clearspeak", // "8 over a equals 6"
    locale: "en",
    modality: "speech",
  }).then(() => Sre.sreReady());
  return speechEngineReady;
}

export async function renderMath(math: string): Promise<RenderedMath> {
  await loadSpeechEngine();
  const speech = Sre.toSpeech(convertToMathML(math));

  return {
    // TeX that fails to parse has no speech, so read out the source instead.
    label: speech || stripDisplayDelimiters(math),
    svg: convertToSvg(math),
  };
}
