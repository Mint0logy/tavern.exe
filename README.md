# Tavern.exe

A fantasy RPG powered by a custom neural network.

## Game vision

Tavern.exe is a single-player RPG about conversations, choices, and uncovering
a conspiracy. The tavern is the heart of the adventure: its inhabitants have
their own personalities, goals, and beliefs, and the player's choices shape
what happens next.

The diagram shows the **planned** flow of a run, not features already
implemented in the current prototype.

```mermaid
flowchart TD
    Start([Start or resume a run]) ==>|New run| Character([Create a character])
    Start ==>|Resume| Tavern
    Character ==> Tavern([Life in the tavern<br/>Talk, investigate, prepare])
    Tavern ==> Event([Events and choices])
    Event ==> Consequences([Consequences and rewards])
    Consequences ==> Tavern
    Tavern ==> Boss([Boss encounters])
    Boss ==> Consequences
    Tavern ==> Finale([Confront the conspiracy])
    Finale ==> Consequences
    Tavern ==>|Conditions met| Victory([Victory and summary])
    Tavern ==> Death([Death and summary])
    Event ==> Death
    Boss ==> Death
    Finale ==> Death

    classDef start fill:#dbeafe,stroke:#2563eb,color:#172554,stroke-width:3px;
    classDef tavern fill:#fef3c7,stroke:#d97706,color:#451a03,stroke-width:3px;
    classDef event fill:#ede9fe,stroke:#7c3aed,color:#2e1065,stroke-width:3px;
    classDef danger fill:#ffe4e6,stroke:#e11d48,color:#4c0519,stroke-width:3px;
    classDef victory fill:#dcfce7,stroke:#16a34a,color:#052e16,stroke-width:3px;
    class Start,Character start;
    class Tavern tavern;
    class Event,Consequences event;
    class Boss,Finale,Death danger;
    class Victory victory;
    linkStyle default stroke:#64748b,stroke-width:3px;
```

Events, encounters, and investigation can lead back to the tavern; victory
requires both resolving the conspiracy and defeating its final adversary.
Detailed gameplay decisions and open questions are in [GAME.txt](./GAME.txt).

## Architecture

- **Frontend** (`apps/web`) presents the game and sends player actions. It
  receives only information the player is allowed to know.
- **Backend** (`apps/api`) owns the run and game rules: it tracks the world,
  participants, choices, dice rolls, and consequences. Persistent storage
  with SQLite is planned.
- **Tavern Brain** (`packages/brain`) is the planned C++ AI heart of the
  project. It proposes dialogue, narrative, and actions; the backend
  validates those proposals and applies any changes to the game state.

The backend and frontend are intended to be completed against a mock Brain
before the real AI is implemented. Currently, this is an early prototype:
the backend stores runs in memory, and the C++ executable echoes input.

## Project structure

- `apps/web` - React, TypeScript, and Vite frontend
- `apps/api` - Node.js HTTP API written in TypeScript
- `packages/brain` - C++20 brain executable
- `data` - training datasets
- `models` - trained model weights

## Build the C++ brain

Run from the repository root:

```bash
cmake -S packages/brain -B packages/brain/build
cmake --build packages/brain/build
```

## Run the application

In separate terminals, from the repository root:

```bash
npm --prefix apps/api start
```

```bash
npm --prefix apps/web run dev
```

The API starts on port `3000` and compiles its TypeScript source before starting. Vite starts on port `5173` and proxies `/api` requests to the API.
