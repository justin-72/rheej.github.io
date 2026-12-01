let keyDisplay = document.querySelector(".key-display");
let synth;


async function playSound(event) {
  // Start the audio system after a key is pressed
  await Tone.start();


  // Create the synthesizer after the first key press
  if (!synth) {
    synth = new Tone.MonoSynth().toDestination();
  }


  // Store the key that was pressed
  let key = event.key.toLowerCase();


  // Display the key on the page
  keyDisplay.textContent = key;


  // Play a different note for each key
  if (key === "r") {
    synth.triggerAttackRelease("E5", "3n");
  }

  else if (key === "u") {
    synth.triggerAttackRelease("E4", "4n");
  }

  else if (key === "n") {
    synth.triggerAttackRelease("D#5", "3n");
  }

  else if (key === "a") {
    synth.triggerAttackRelease("D#4", "4n");
  }

  else if (key === "w") {
    synth.triggerAttackRelease("C#5", "3n");
  }

  else if (key === "y") {
    synth.triggerAttackRelease("C#4", "4n");
  }

  else if (key === "b") {
    synth.triggerAttackRelease("A4", "3n");
  }

  else if (key === "p") {
    synth.triggerAttackRelease("G#4", "3n");
  }

}

// Listen for a keyboard press anywhere on the page
document.addEventListener("keydown", playSound);