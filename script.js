
document.addEventListener('DOMContentLoaded', () => {

    // Gardener's Atlas: Environment controller

    const environment = document.getElementById('environment');
    const image = document.getElementById('environment-image');
    const weatherDisplay = document.getElementById('weather-display');
    const layerContainer = document.getElementById('layer-container');

    const audio = document.getElementById('environment-audio');
    // Separate audio player for past-scene window previews

    const previewAudio = new Audio();
    const soundToggle = document.getElementById('sound-toggle');

    // Remember the visitor's sound preference

    let soundEnabled = localStorage.getItem('gardenersAtlasSound') === 'true';
    let playbackBlocked = false;

    // Update the sound control

    function updateSoundButton() {

    soundToggle.setAttribute('aria-pressed', soundEnabled);

    if (!soundEnabled) {
        soundToggle.setAttribute('aria-label', 'Sound off');
    } else if (playbackBlocked) {
        soundToggle.setAttribute('aria-label', 'Sound on — tap to start');
    } else {
        soundToggle.setAttribute('aria-label', 'Sound on');
    }
}

    // Play the current environment's sound

    function playCurrentSound() {

        if (!soundEnabled || !audio.src) {
            return;
        }

        audio.play()
            .then(() => {
                playbackBlocked = false;
                updateSoundButton();
            })
            .catch(() => {
                playbackBlocked = true;
                updateSoundButton();
            });
    }

    // Change the environmental sound

    function changeEnvironmentSound(currentEnvironment) {

        // Stop the previous recording

        audio.pause();
        audio.currentTime = 0;

        playbackBlocked = false;

        // Handle environments without sound

        if (!currentEnvironment.sound) {
            audio.removeAttribute('src');
            audio.load();
            updateSoundButton();
            return;
        }

        // Load the new recording

        audio.src = currentEnvironment.sound;
        audio.load();

        // Play if the visitor has enabled sound

        playCurrentSound();

        updateSoundButton();
    }

    // Gentle hover sound for interactive objects in Bog Garden Paths

function playGentleHoverSound() {

    if (!soundEnabled) {
        return;
    }

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        return;
    }

    const context = new AudioContextClass();

    context.resume().then(() => {

        const gain = context.createGain();
        gain.gain.setValueAtTime(0, context.currentTime);
        gain.gain.linearRampToValueAtTime(0.035, context.currentTime + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.9);

        gain.connect(context.destination);

        [523.25, 659.25].forEach(frequency => {

            const oscillator = context.createOscillator();
            oscillator.type = 'sine';
            oscillator.frequency.value = frequency;

            oscillator.connect(gain);
            oscillator.start();
            oscillator.stop(context.currentTime + 0.95);

        });

        setTimeout(() => context.close(), 1200);

    }).catch(() => {});
}

   // Track whether an environment has already been displayed

let hasDisplayedInitialEnvironment = false;
   
    // Identify and display an environment

    function showEnvironment(environmentID, transitionComplete = false) {

    const currentEnvironment = environments[environmentID];

    if (!currentEnvironment) {
        return;
    }

    // Stop any active past-scene window preview when navigating

previewAudio.pause();
previewAudio.currentTime = 0;

document.querySelectorAll('.past-window.is-previewing').forEach(window => {
    window.classList.remove('is-previewing');
});

    environment.dataset.environment = environmentID;

    // Update the standalone weather display

if (currentEnvironment.weather) {
    weatherDisplay.innerHTML = `
        <span class="weather-date">${currentEnvironment.weather.date}</span>
        <span class="weather-temperature">${currentEnvironment.weather.temperature}</span>
        <span class="weather-conditions">${currentEnvironment.weather.conditions}</span>
    `;
}

// Determine whether this is the first environment or a transition

const shouldTransition = hasDisplayedInitialEnvironment;
hasDisplayedInitialEnvironment = true;

image.alt = currentEnvironment.name;

console.log(
    currentEnvironment.name,
    'natural:', image.naturalWidth, image.naturalHeight,
    'displayed:', image.getBoundingClientRect().width, image.getBoundingClientRect().height
);

if (shouldTransition && !transitionComplete) {

    // Create a temporary image for the environment transition

    const transitionImage = document.createElement('img');

    transitionImage.classList.add('environment-transition-image');
    transitionImage.alt = '';
    transitionImage.setAttribute('aria-hidden', 'true');

    transitionImage.onload = () => {

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {

                transitionImage.classList.add('is-visible');

                // Wait for the fade to finish

                setTimeout(() => {

                    // Load the new painting into the permanent image

                    image.onload = () => {

    transitionImage.remove();
    image.onload = null;

    // Now update the rest of the environment

    showEnvironment(environmentID, true);
};

                    image.src = currentEnvironment.image;

                }, 1500);

            });
        });

    };

    transitionImage.onerror = () => {
        transitionImage.remove();
        image.src = currentEnvironment.image;
        showEnvironment(environmentID, true);
    };

    transitionImage.src = currentEnvironment.image;

    image.parentElement.appendChild(transitionImage);

    // Stop here until the transition has finished

    return;

} else {

    // First visit or completed transition

    if (image.getAttribute('src') !== currentEnvironment.image) {
        image.src = currentEnvironment.image;
    }

}

    document.title = currentEnvironment.name + " — Gardener's Atlas";

    // Display the environment's layers

    while (layerContainer.firstChild) {
    layerContainer.removeChild(layerContainer.firstChild);
}

// Add animated rain to the 2023 environment
if (environmentID === 'e0003') {
    const rain = document.createElement('img');
    rain.src = 'images/rain.svg';
    rain.classList.add('rain-overlay');
    rain.alt = '';
    rain.setAttribute('aria-hidden', 'true');
    layerContainer.appendChild(rain);
}



    document.getElementById('phone-container').innerHTML = '';

    if (currentEnvironment.layers) {

        currentEnvironment.layers.forEach(layer => {

    let layerElement;

    if (layer.type === 'phone') {

        // Create the phone wrapper

        layerElement = document.createElement('div');
        layerElement.classList.add('environment-layer', 'phone-layer');

        const phoneImage = document.createElement('img');
        phoneImage.src = layer.image;
        phoneImage.alt = '';
        phoneImage.classList.add('phone-layer-image');

        layerElement.appendChild(phoneImage);

        // Create the screen text

        const screen = document.createElement('div');
        screen.classList.add('phone-screen-overlay');

        const date = document.createElement('div');
        date.textContent = layer.screen.date;
        date.classList.add('phone-date');

        const temperature = document.createElement('div');
        temperature.textContent = layer.screen.temperature;
        temperature.classList.add('phone-temperature');

        const conditions = document.createElement('div');
        conditions.textContent = layer.screen.conditions;
        conditions.classList.add('phone-conditions');

        // Place date and weather conditions on the same line

const topRow = document.createElement('div');
topRow.classList.add('phone-top-row');

topRow.appendChild(date);
topRow.appendChild(conditions);

screen.appendChild(topRow);
screen.appendChild(temperature);

        layerElement.appendChild(screen);

    } else if (layer.id === 'e0001-l0003') {

    // Create the 2023 window with its year label

    layerElement = document.createElement('div');
    layerElement.classList.add('environment-layer', 'past-window');

    const windowImage = document.createElement('img');
    windowImage.src = layer.image;
    windowImage.alt = '';
    windowImage.style.display = 'block';
    windowImage.style.width = '100%';
    windowImage.style.height = 'auto';

    layerElement.appendChild(windowImage);

    // Create the rain preview inside the 2023 window

const windowRain = document.createElement('img');
windowRain.src = 'images/rain.svg';
windowRain.alt = '';
windowRain.setAttribute('aria-hidden', 'true');
windowRain.classList.add('window-rain-preview');

layerElement.appendChild(windowRain);

// Reveal the rain while the window is hovered



    const yearLabel = document.createElement('div');
    yearLabel.classList.add('past-window-year');
    yearLabel.textContent = '2023';

    layerElement.appendChild(yearLabel);

} else {

    // Create an ordinary image layer

    layerElement = document.createElement('img');
    layerElement.src = layer.image;
    layerElement.alt = '';

    layerElement.classList.add('environment-layer');

}

    layerElement.dataset.layer = layer.id;

    if (layer.id === 'e0001-l0003') {
    layerElement.classList.add('past-window');
}




// Prepare the lawnmower for its intermittent appearances

if (layer.id === 'e0002-l0002') {
    layerElement.classList.add('mower-intermittent');
}

// The phone is positioned separately in the wooden menu.

if (layer.type !== 'phone') {

    layerElement.style.left = (layer.x || 0) + '%';
    layerElement.style.top = (layer.y || 0) + '%';
    layerElement.style.width = (layer.width || 20) + '%';

}

    if (layer.target) {
    layerElement.addEventListener('click', () => {
        window.location.hash = layer.target;
    });
}

// Gentle hover sound for the sprayer in e0001

if (environmentID === 'e0001' && layer.id === 'e0001-l0001') {
    layerElement.addEventListener('mouseenter', () => {
        playGentleHoverSound();
    });
}

// Subtle click sound for navigation arrows

if (
    layer.id === 'e0001-l0004' ||
    layer.id === 'e0002-l0003' ||
    layer.id === 'e0003-l0002' ||
    layer.id === 'e0004-l0001'
) {
    layerElement.addEventListener('mouseenter', () => {
        playArrowClick();
    });
}

// Subtle interface click for navigation arrows

function playArrowClick() {

    if (!soundEnabled) {
        return;
    }

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        return;
    }

    const context = new AudioContextClass();

    context.resume().then(() => {

        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(1100, context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(
            650,
            context.currentTime + 0.045
        );

        gain.gain.setValueAtTime(0.018, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            context.currentTime + 0.05
        );

        oscillator.connect(gain);
        gain.connect(context.destination);

        oscillator.start();
        oscillator.stop(context.currentTime + 0.05);

        oscillator.onended = () => context.close();

    }).catch(() => {});
}

// Preview an earlier scene when its window is hovered

if (layer.preview && layer.target) {

    const previewEnvironment = environments[layer.target];

    layerElement.addEventListener('mouseenter', () => {

        // Play the sound belonging to the earlier scene

        if (soundEnabled && previewEnvironment.sound) {
            previewAudio.src = previewEnvironment.sound;
            previewAudio.currentTime = 0;
            previewAudio.play().catch(() => {});
        }

    });

    layerElement.addEventListener('mouseleave', () => {

        // Stop the preview sound

        previewAudio.pause();
        previewAudio.currentTime = 0;

    });
}

    if (layer.type === 'phone') {
    document.getElementById('phone-container').appendChild(layerElement);
} else {
    layerContainer.appendChild(layerElement);
}

    // Gardener's Atlas — intermittent lawnmower appearances

if (layer.id === 'e0002-l0002') {

    const mowerPositions = [
        { x: 65, y: 75 },
        { x: 45, y: 65 },
        { x: 25, y: 75 },
        { x: 0.8, y: 65 },
        { x: 89, y: 69 }
    ];

    let positionIndex = 0;

    function showMower() {

        const position = mowerPositions[positionIndex];

        // Move the mower while it is invisible

        layerElement.style.left = position.x + '%';
        layerElement.style.top = position.y + '%';

        // Fade in

        layerElement.style.opacity = '1';

        // After 4 seconds, begin fading out

        setTimeout(() => {

            layerElement.style.opacity = '0';

            // After the 1-second fade, wait 5 seconds

            setTimeout(() => {

                positionIndex = (positionIndex + 1) % mowerPositions.length;

                showMower();

            }, 2000);

        }, 4000);
    }

    // Begin the first appearance

    showMower();
}
    });
    }


   
    // Add the Storm Éowyn alert to the painted office telephone

    if (environmentID === 'e0004') {

        const normalWeatherContent = weatherDisplay.innerHTML;
        const stormAlert = document.createElement('div');
        stormAlert.classList.add('storm-alert-screen');

        stormAlert.innerHTML = `
            <div class="storm-alert-heading">**MET OFFICE**</div>
            
            <div class="storm-alert-warning">Update</div>
        `;

        layerContainer.appendChild(stormAlert);

             

                        stormAlert.addEventListener('mouseenter', () => {
           weatherDisplay.innerHTML = `
    <div class="weather-alert-ticker">
        <div class="weather-alert-track">
            <span>⚠ RED WARNING — STORM ÉOWYN — SEVERE WINDS EXPECTED —</span>
            <span>⚠ RED WARNING — STORM ÉOWYN — SEVERE WINDS EXPECTED —</span>
        </div>
    </div>
`;

            if (soundEnabled) {
                const AudioContextClass =
                    window.AudioContext || window.webkitAudioContext;

                if (AudioContextClass) {
                    const context = new AudioContextClass();

                    context.resume().then(() => {
                        [880, 1174.66].forEach((frequency, index) => {
                            const oscillator = context.createOscillator();
                            const gain = context.createGain();

                            oscillator.type = 'sine';
                            oscillator.frequency.value = frequency;

                            const startTime = context.currentTime + index * 0.16;

                            gain.gain.setValueAtTime(0, startTime);
                            gain.gain.linearRampToValueAtTime(0.09, startTime + 0.025);
                            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

                            oscillator.connect(gain);
                            gain.connect(context.destination);

                            oscillator.start(startTime);
                            oscillator.stop(startTime + 0.36);
                        });

                        setTimeout(() => context.close(), 1000);
                    }).catch(() => {});
                }
            }
        });

        stormAlert.addEventListener('mouseleave', () => {
    weatherDisplay.innerHTML = normalWeatherContent;
});

        // Reveal the alert after two seconds

        setTimeout(() => {

            stormAlert.classList.add('is-visible');

            // Play a gentle two-note notification chime

            if (soundEnabled) {

                const AudioContextClass =
                    window.AudioContext || window.webkitAudioContext;

                if (AudioContextClass) {

                    const context = new AudioContextClass();

                    context.resume().then(() => {

                        [880, 1174.66].forEach((frequency, index) => {

                            const oscillator = context.createOscillator();
                            const gain = context.createGain();

                            oscillator.type = 'sine';
                            oscillator.frequency.value = frequency;

                            const startTime = context.currentTime + index * 0.16;

                            gain.gain.setValueAtTime(0, startTime);
                            gain.gain.linearRampToValueAtTime(0.09, startTime + 0.025);
                            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

                            oscillator.connect(gain);
                            gain.connect(context.destination);

                            oscillator.start(startTime);
                            oscillator.stop(startTime + 0.36);

                        });

                        setTimeout(() => context.close(), 1000);

                    }).catch(() => {});

                }
            }

                }, 2000);
    }

    // Finish displaying the environment

    changeEnvironmentSound(currentEnvironment);

    console.log('Environment loaded:', currentEnvironment.name);

    }

    // Handle environment navigation

    const environmentLinks = document.querySelectorAll('a[data-environment]');

    environmentLinks.forEach(link => {

        link.addEventListener('click', event => {

            event.preventDefault();

            const environmentID = link.dataset.environment;

            window.location.hash = environmentID;

        });

    });

    // Respond to URL changes

    function loadEnvironmentFromURL() {

        const environmentID = window.location.hash.substring(1)
            || environment.dataset.environment;

        showEnvironment(environmentID);
    }

    window.addEventListener('hashchange', loadEnvironmentFromURL);

    // Gardener's Atlas — Info toggle

const aboutToggle = document.getElementById('about-toggle');
const aboutText = document.getElementById('about-text');

aboutToggle.addEventListener('click', () => {

    const isExpanded = aboutToggle.getAttribute('aria-expanded') === 'true';

    aboutToggle.setAttribute('aria-expanded', !isExpanded);

    aboutText.hidden = isExpanded;

});
    
    // Sound control

    soundToggle.addEventListener('click', () => {

        if (soundEnabled && playbackBlocked) {
            playCurrentSound();
            return;
        }

        soundEnabled = !soundEnabled;

        localStorage.setItem('gardenersAtlasSound', soundEnabled);

        if (soundEnabled) {
            playCurrentSound();
        } else {
            audio.pause();
            playbackBlocked = false;
        }

        updateSoundButton();

    });

    // Initialise the website

    updateSoundButton();
    loadEnvironmentFromURL();

});
