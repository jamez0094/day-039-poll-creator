# Poll Creator

Welcome to the Poll Creator! This application allows users to create custom polls, share them, and view real-time results after participants have cast their votes. It's built with a modern web stack, providing a seamless experience for both poll creators and voters.

## Features

*   **Create Polls**: Easily define a poll question and multiple options for voters to choose from.
*   **Vote on Polls**: Users can select their preferred option on any public poll.
*   **View Results**: See real-time voting results, displayed as percentages for each option.
*   **Responsive UI**: A clean, intuitive, and responsive user interface built with Tailwind CSS.
*   **Backend API**: A dedicated Node.js (Express) backend to manage poll data and votes.

## Tech Stack

*   **Frontend**: React.js, JavaScript, React Router DOM, Axios, Tailwind CSS
*   **Backend**: Node.js, Express.js, CORS, UUID

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have Node.js and npm (or yarn) installed on your system.

*   [Node.js](https://nodejs.org/en/download/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd poll-creator
    ```

2.  **Install Backend Dependencies:**
    Navigate into the `backend` directory and install the necessary packages.
    ```bash
    cd backend
    npm install
    # or yarn install
    ```

3.  **Start the Backend Server:**
    From the `backend` directory, start the server.
    ```bash
    npm start
    # or yarn start
    ```
    The backend server will run on `http://localhost:5000`.

4.  **Install Frontend Dependencies:**
    Open a new terminal, navigate back to the project root, then into the `client` directory (or wherever your frontend is located, in this case, the project root itself, so just `cd ..` if you are in `backend`).
    ```bash
    cd .. # if you are in 'backend' directory, otherwise skip
    npm install
    # or yarn install
    ```

5.  **Start the Frontend Development Server:**
    From the project root (where `package.json` for frontend is), start the React development server.
    ```bash
    npm start
    # or yarn start
    ```
    The frontend application will typically open in your browser at `http://localhost:3000`.

## Usage

Once both the backend and frontend servers are running:

1.  **Home Page**: You'll see a list of existing polls, or a message if none exist.
2.  **Create a Poll**: Navigate to the "Create Poll" link to define your poll question and add multiple options.
3.  **Vote**: Click on any poll from the list to view its details and cast your vote.
4.  **View Results**: After voting on a poll, or if results are already available, you'll see the percentage breakdown for each option.
