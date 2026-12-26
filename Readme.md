# Audio Visualizer

A small, browser-based audio visualizer. Choose an audio file and watch its frequencies in a cool circular visualisation.

## Features

- Loads a file from your device
- Display a circular, fft based visualization
- Smooth frequency data for a softer visual effect

## How it works

The visualizer connects the audio element to a js built in analyser, reads frequency data, cuts off high frequencies rarely found in music, applies a 10th-order low-pass filter for smoothing and then draws the values as colored inverted bars around a circle on an HTML canvas.
