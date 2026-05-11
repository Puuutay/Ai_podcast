function playPodcast() {
  const text = document.getElementById("script").value;
  const lines = text.split("\n");

  let index = 0;

  function speakNext() {
    if (index >= lines.length) return;

    const line = lines[index].trim();

    if (!line) {
      index++;
      speakNext();
      return;
    }

    const parts = line.split(":");

    if (parts.length < 2) {
      index++;
      speakNext();
      return;
    }

    const speaker = parts[0].trim();
    const dialogue = parts.slice(1).join(":").trim();

    const utterance = new SpeechSynthesisUtterance(dialogue);

    const voices = speechSynthesis.getVoices();

    if (speaker.toLowerCase().includes("marco")) {
      utterance.voice = voices[0];
      utterance.pitch = 1;
    } else {
      utterance.voice = voices[1] || voices[0];
      utterance.pitch = 1.3;
    }

    utterance.rate = 1;

    utterance.onend = () => {
      index++;
      speakNext();
    };

    speechSynthesis.speak(utterance);
  }

  speakNext();
}
