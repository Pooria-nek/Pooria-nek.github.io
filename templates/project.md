---
# Copy this file to src/content/projects/your-project-slug.md
# Remove this comment block after filling in the frontmatter.

title: "Project Name"
description: "Short description of the hardware / firmware project."
language: en          # en | fa
status: active        # active | completed | archived
technologies:
  - PlatformIO
  - ESP32
  - C++
  # add more: Arduino, STM32, FreeRTOS, etc.
repository: https://github.com/your-user/your-repo
# demo: https://example.com   # optional live demo or docs link
startDate: 2026-01-01
# endDate: 2026-06-01         # optional
tags: [firmware, embedded, esp32]
draft: true
# cover: /images/project-cover.jpg
---

## Summary

What the device does and why it was built.

## Hardware

- **MCU:** ESP32 / STM32 / ...
- **Sensors / peripherals:** ...
- **Power:** ...
- **Schematic / board:** link or brief description

## Firmware

Developed with [PlatformIO](https://platformio.org/).

```ini
; platformio.ini highlights
[env:esp32dev]
platform = espressif32
board = esp32dev
framework = arduino
```

### Build & upload

```bash
pio run -t upload
```

### Monitor

```bash
pio device monitor
```

## Features

- Feature one
- Feature two

## Repository

Source, issues, and releases: [GitHub](https://github.com/your-user/your-repo)

## Notes

Any extra details, known limitations, or related posts.
