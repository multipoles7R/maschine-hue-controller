loadAPI(16);
host.defineController("Custom", "Maschine Jam Hue Control", "1.0", "a1b2c3d4");
host.defineMidiPorts(1, 1);
host.addDeviceNameBasedDiscoveryPair(["Maschine Jam"], ["Maschine Jam"]);

// Configuration Hue - REPLACE WITH YOUR VALUES
const HUE_BRIDGE_IP = "YOUR_HUE_BRIDGE_IP"; // e.g., "192.168.0.14"
const HUE_API_KEY = "YOUR_HUE_API_KEY"; // Get from bridge

// Mapping: Pad 0 (note 36) = Light 1, Pad 1 (note 37) = Light 2
const LIGHT_PADS = {
  0: { lightId: "1", note: 36, name: "Light 1" },
  1: { lightId: "2", note: 37, name: "Light 2" }
};

let transport;
let lightStates = {};

function init() {
  transport = host.createTransport();
  
  // MIDI IN configuration
  host.getMidiInPort(0).setMidiCallback(onMidi);
  
  // MIDI OUT - send mode command
  const midiOut = host.getMidiOutPort(0);
  // Set Maschine Jam to MIDI mode
  midiOut.sendSysex("F0 00 21 09 15 00 4D 00 01 01 F7");
  
  // Turn off all pads (notes 36-99)
  clearAllPads();
  
  // Start polling light states every 2 seconds
  host.scheduleTask(updateLightStates, null, 0);
  setInterval(() => {
    host.scheduleTask(updateLightStates, null, 0);
  }, 2000);
  
  println("Maschine Jam Hue Control initialized!");
}

function clearAllPads() {
  const midiOut = host.getMidiOutPort(0);
  // Turn off all pads (notes 36 to 99 on Maschine Jam)
  for (let note = 36; note < 100; note++) {
    midiOut.sendMidi(0x90, note, 0); // Note Off
    midiOut.sendMidi(0x80, note, 0); // Also send Note Off message
  }
  // Also turn off other LEDs
  for (let cc = 64; cc < 128; cc++) {
    midiOut.sendMidi(0xB0, cc, 0);
  }
}

function onMidi(status, data1, data2) {
  // Note On from pads (0x90 = Note On, data2 > 0 = pressed)
  if (status === 0x90 && data2 > 0) {
    // Find pad by MIDI note
    const padIndex = Object.keys(LIGHT_PADS).find(
      key => LIGHT_PADS[key].note === data1
    );
    
    if (padIndex !== undefined) {
      toggleLight(LIGHT_PADS[padIndex].lightId);
    } else {
      // If any other pad is pressed, immediately turn it off
      const midiOut = host.getMidiOutPort(0);
      midiOut.sendMidi(0x90, data1, 0);
    }
  }
}

function toggleLight(lightId) {
  // Toggle light via Hue API
  const currentState = lightStates[lightId] || false;
  const newState = !currentState;
  
  // HTTPS request to Hue Bridge
  const http = host.createHTTPRequest();
  const url = `https://${HUE_BRIDGE_IP}/api/${HUE_API_KEY}/lights/${lightId}/state`;
  
  http.setRequestMethod("PUT");
  http.setRequestHeader("Content-Type", "application/json");
  http.setRequestBody(JSON.stringify({ on: newState }));
  
  http.sendRequestAsync(url, (response) => {
    if (response.status === 200) {
      lightStates[lightId] = newState;
      updatePadLED(lightId, newState);
      println(`Light ${lightId} turned ${newState ? "ON" : "OFF"}`);
    }
  });
}

function updateLightStates() {
  // Fetch current state of lights from Hue
  const http = host.createHTTPRequest();
  const url = `https://${HUE_BRIDGE_IP}/api/${HUE_API_KEY}/lights`;
  
  http.sendRequestAsync(url, (response) => {
    if (response.status === 200) {
      const lights = JSON.parse(response.body);
      
      Object.keys(LIGHT_PADS).forEach(padIndex => {
        const config = LIGHT_PADS[padIndex];
        const light = lights[config.lightId];
        
        if (light) {
          lightStates[config.lightId] = light.state.on;
          updatePadLED(config.lightId, light.state.on);
        }
      });
      
      // Force all other pads to stay off
      const midiOut = host.getMidiOutPort(0);
      for (let note = 36; note < 100; note++) {
        if (note !== 36 && note !== 37) {
          midiOut.sendMidi(0x90, note, 0);
        }
      }
    }
  });
}

function updatePadLED(lightId, isOn) {
  // Find pad by light ID
  const padIndex = Object.keys(LIGHT_PADS).find(
    key => LIGHT_PADS[key].lightId === lightId
  );
  
  if (padIndex !== undefined) {
    const note = LIGHT_PADS[padIndex].note;
    const velocity = isOn ? 127 : 0; // White when ON, off when OFF
    
    const midiOut = host.getMidiOutPort(0);
    midiOut.sendMidi(0x90, note, velocity);
  }
}

function sendControlChange(cc, value) {
  const midiOut = host.getMidiOutPort(0);
  midiOut.sendMidi(0xB0, cc, value);
}

function flush() {
  // Called regularly by Bitwig
}

function exit() {
  // Clean exit - turn off all pads
  const midiOut = host.getMidiOutPort(0);
  for (let note = 36; note < 100; note++) {
    midiOut.sendMidi(0x90, note, 0);
  }
  println("Maschine Jam Hue Control stopped.");
}
