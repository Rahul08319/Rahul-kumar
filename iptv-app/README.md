
# IPTV Web Application

A modern, responsive IPTV web application built with React and Vite. This application allows users to stream live TV channels by providing an M3U playlist URL.

## Features

*   **M3U Playlist Parsing**: Automatically parses M3U/M3U8 playlists to extract channel information, logos, and categories.
*   **Video Player**: Built-in HLS player (using `hls.js`) with support for adaptive bitrate streaming.
*   **Categories & Organization**: Automatically groups channels by the categories defined in the playlist.
*   **Favorites**: Save your favorite channels for quick access.
*   **Search**: Filter channels by name.
*   **Responsive Design**: Works on desktop and mobile devices.
*   **Dark Mode**: Clean, modern dark interface.
*   **Persistence**: Remembers your last used playlist URL and favorite channels.

## Tech Stack

*   **Frontend**: React, Vite
*   **Styling**: CSS (Modular & Variables)
*   **Player**: hls.js
*   **Icons**: Lucide React

## Setup & Installation

1.  Navigate to the project directory:
    ```bash
    cd iptv-app
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Build for production:
    ```bash
    npm run build
    ```

## Usage

1.  Open the application.
2.  Paste a valid M3U playlist URL (e.g., from `https://github.com/iptv-org/iptv`) into the input field at the top right.
3.  Click the download button.
4.  Browse channels by category or search by name.
5.  Click a channel card to start playing.

## Project Structure

*   `src/components`: UI components (Sidebar, Player, Grid, etc.)
*   `src/utils`: Helper functions (M3U parser)
*   `src/hooks`: Custom React hooks (if any)
*   `src/App.jsx`: Main application logic and state management.
