# 🎹 Maschine Jam + Philips Hue Controller

Control your Philips Hue lights directly from your Native Instruments Maschine Jam MIDI controller! This project provides multiple implementations to map individual pads on the Maschine Jam to control Philips Hue lights, with real-time feedback and synchronization.

## ✨ Features

- **Direct MIDI Control**: Use Maschine Jam pads to toggle Philips Hue lights on/off
- **Visual Feedback**: Pad LEDs reflect the actual state of your lights
- **Multiple Implementations**:
  - Bitwig Studio JavaScript controller script
  - Python command-line application
  - Python GUI application (cross-platform)
  - Python web application (browser-based)
- **Real-time Sync**: Automatic polling to keep pads in sync with light states
- **Clean Interface**: Only active pads (controlling lights) are lit; all others stay off
- **HTTPS Support**: Secure connection to Philips Hue Bridge

## 📋 Requirements

### Hardware
- Native Instruments Maschine Jam
- Philips Hue Bridge (v2 or Pro)
- Philips Hue lights (color or white)
- Computer (macOS, Windows, or Linux)

### Software
- **For Bitwig version**: Bitwig Studio 3.0+
- **For Python versions**: Python 3.6+
- Philips Hue Bridge with API access

## 🚀 Quick Start

### 1. Get Your Hue Bridge Information

You need two pieces of information:

#### Find Your Bridge IP Address
- Open the Philips Hue app on your phone
- Go to **Settings → Hue Bridges → [Your Bridge] → Network Settings**
- Note the **IP Address** (e.g., `192.168.0.14`)

#### Create an API Key

**Option 1: Via Web Browser**
1. Go to `http://YOUR_BRIDGE_IP/debug/clip.html` in your browser
2. In the URL field, enter: `/api`
3. In the Message Body field, enter:
   ```json
   {"devicetype":"MaschineHueController#YourName"}
   ```
4. Click **POST**
5. **Within 30 seconds**, press the physical button on your Hue Bridge
6. Click **POST** again
7. You'll receive a response like:
   ```json
   [{"success":{"username":"1234567890abcdef1234567890abcdef"}}]
   ```
8. Copy the `username` value - this is your API key!

**Option 2: Via Hue App** (if available on your bridge model)
- Settings → Hue Bridge → API → Create New API Key

### 2. Choose Your Implementation

#### Option A: Bitwig Studio (Recommended for music producers)

See [docs/BITWIG.md](docs/BITWIG.md) for detailed instructions.

#### Option B: Python GUI Application (Easiest for non-technical users)

See [docs/PYTHON_GUI.md](docs/PYTHON_GUI.md) for detailed instructions.

#### Option C: Python Command Line

See [docs/PYTHON_CLI.md](docs/PYTHON_CLI.md) for detailed instructions.

#### Option D: Python Web Application

See [docs/PYTHON_WEB.md](docs/PYTHON_WEB.md) for detailed instructions.

## 📁 Repository Structure

```
maschine-hue-controller/
├── README.md                           # This file
├── LICENSE                             # MIT License
├── .gitignore                          # Python/macOS ignores
├── .env.example                        # Example environment variables
├── scripts/                            # Controller scripts
│   ├── MaschineJamHue.js              # Bitwig Studio controller
│   └── maschine_hue_control.py        # Python CLI version
├── app/                                # Application implementations
│   ├── maschine_hue_gui.py            # Python GUI (Tkinter)
│   ├── maschine_hue_web.py            # Python Web (Flask/HTTP server)
│   └── requirements.txt               # Python dependencies
└── docs/                               # Documentation
    ├── SETUP_HUE.md                   # Detailed Hue Bridge setup
    ├── BITWIG.md                      # Bitwig Studio installation
    ├── PYTHON_GUI.md                  # GUI application guide
    ├── PYTHON_CLI.md                  # CLI application guide
    ├── PYTHON_WEB.md                  # Web application guide
    └── TROUBLESHOOTING.md             # Common issues and solutions
```

## ⚙️ Configuration

All implementations require configuration of:
1. **Hue Bridge IP address**
2. **Hue API key**
3. **Light IDs** you want to control

For security, sensitive values should be stored in a `.env` file (see `.env.example`).

### Environment Variables

Create a `.env` file in the project root:

```bash
HUE_BRIDGE_IP=192.168.0.14
HUE_API_KEY=your-api-key-here
LIGHT_1_ID=1
LIGHT_2_ID=2
```

**⚠️ IMPORTANT**: Never commit your actual `.env` file with real credentials!

## 🎮 Usage

### Default Mapping

By default, the controller is configured for **2 lights**:

- **Pad 1** (top-left, MIDI note 36) → Light ID 1
- **Pad 2** (next to it, MIDI note 37) → Light ID 2
- **All other pads** → Disabled (stay off)

### Pad Feedback

- **White/Lit pad** = Light is ON
- **Dark pad** = Light is OFF
- **Grayed out pads** = Not mapped (inactive)

### Customization

You can easily modify the number of lights and their mapping by editing the configuration in each implementation.

## 🛠️ Development

### Python Dependencies

```bash
pip install -r app/requirements.txt
```

### Testing Without Hardware

All Python implementations include a **simulation mode** that works without a physical Maschine Jam connected.

## 📚 Documentation

- [Hue Bridge Setup](docs/SETUP_HUE.md) - Complete guide to configuring your Philips Hue Bridge
- [Bitwig Installation](docs/BITWIG.md) - Installing and configuring the Bitwig controller script
- [Python GUI Guide](docs/PYTHON_GUI.md) - Using the graphical application
- [Troubleshooting](docs/TROUBLESHOOTING.md) - Common issues and solutions

## 🤝 Contributing

Contributions are welcome! Areas for improvement:

- [ ] Support for more than 2 lights
- [ ] Color control (beyond on/off)
- [ ] Brightness control
- [ ] Scenes and groups
- [ ] macOS native application (Swift/SwiftUI)
- [ ] Windows native application
- [ ] Support for other MIDI controllers

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Native Instruments for the Maschine Jam
- Signify (Philips) for the Hue API
- Bitwig Studio for their extensible controller API

## ⚠️ Disclaimer

This is an unofficial, community-created project. It is not affiliated with, endorsed by, or supported by Native Instruments, Signify, or Bitwig.

## 📞 Support

If you encounter issues:

1. Check the [Troubleshooting Guide](docs/TROUBLESHOOTING.md)
2. Search existing [Issues](../../issues)
3. Create a new issue with:
   - Your operating system
   - Implementation you're using (Bitwig/Python/etc.)
   - Error messages or logs
   - Steps to reproduce the problem

## 🎵 Enjoy!

Have fun controlling your lights with your Maschine Jam! 🎹💡
