
const statusLight = document.getElementById("statusLight");
const statusText = document.getElementById("statusText");
const statusMessage = document.getElementById("statusMessage");
const historyList = document.getElementById("history");

function changeStatus(status) {
  statusLight.className = "light " + status;

    if (status === "green") {
        statusText.textContent = "SYSTEM NORMAL";
            statusMessage.textContent = "No gas leakage detected.";
              } else if (status === "yellow") {
                  statusText.textContent = "WARNING";
                      statusMessage.textContent = "Caution! Check the system.";
                        } else {
                            statusText.textContent = "DANGER";
                                statusMessage.textContent = "Simulated gas leakage alert!";
                                    playAlarm();
                                      }

                                        const item = document.createElement("li");
                                          item.textContent = statusText.textContent + " - " + new Date().toLocaleTimeString();
                                            historyList.prepend(item);
                                            }

                                            function resetSystem() {
                                              changeStatus("green");
                                              }

                                              function playAlarm() {
                                                const audio = new AudioContext();
                                                  const oscillator = audio.createOscillator();
                                                    const gain = audio.createGain();

                                                      oscillator.connect(gain);
                                                        gain.connect(audio.destination);

                                                          oscillator.frequency.value = 800;
                                                            gain.gain.value = 0.15;

                                                              oscillator.start();
                                                                oscillator.stop(audio.currentTime + 1);
                                                                }
                                                                