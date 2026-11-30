/* Microphone recorder used by the Admin panel. One recording at a time;
   endRecording() resolves with the recorded Blob after the tracks stop. */

let active = null;
let starting = false;

export function recordingActive() {
  return Boolean(active);
}

export async function beginRecording() {
  if (active || starting) return false;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
    throw new Error("recording unsupported");
  }

  starting = true;
  let stream;
  let recorder;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
    const mime = types.find(type => {
      try { return MediaRecorder.isTypeSupported(type); } catch (e) { return false; }
    }) || "";
    recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
  } catch (err) {
    if (stream) stream.getTracks().forEach(track => track.stop());
    starting = false;
    throw err;
  }
  starting = false;
  const mime = recorder.mimeType || "audio/webm";
  const chunks = [];
  let resolveDone;
  const done = new Promise(resolve => { resolveDone = resolve; });

  recorder.ondataavailable = event => {
    if (event.data && event.data.size) chunks.push(event.data);
  };
  recorder.onstop = () => {
    stream.getTracks().forEach(track => track.stop());
    const blob = new Blob(chunks, { type: mime || "audio/webm" });
    active = null;
    resolveDone(blob);
  };

  recorder.start(160);
  active = { recorder, done };
  return true;
}

export async function endRecording() {
  if (!active) return null;
  const { recorder, done } = active;
  try {
    if (recorder.state !== "inactive") recorder.stop();
    return await done;
  } catch (e) {
    active = null;
    return null;
  }
}
