# Task Dashboard & Form Builder

A modern, responsive React application featuring a dynamic Todo Dashboard and a Premium Form Builder interface.

## 🚀 Setup Instructions

1. **Install Dependencies**:
   ```bash
   pnpm install
   ```

2. **Run Development Server**:
   ```bash
   pnpm dev
   ```

3. **Build for Production**:
   ```bash
   pnpm build
   ```

## 🧠 Technical Approach

### Task Dashboard Filtering Logic
The core challenge in the task dashboard was ensuring that statistics (Total, Completed, Pending) remained accurate to the selected **User** and **Status** context while allowing the user to **Search** within that context without skewing the overall dashboard metrics.

*   **Multi-Stage Filtering**: We implemented a two-stage filtering process in the `useTodos` hook. 
    1.  **Base Context**: Tasks are first filtered by `userId` and `status`. These results are used to calculate the dashboard counts (Total, Completed, Pending) and the completion percentage.
    2.  **Search Overlay**: A secondary filter is applied to the base context to handle search queries. This result is used to render the actual list of todo cards and the "Matches" chip.
*   **State Management**: We used **Zustand** with persistence to manage filter states across sessions, ensuring a seamless user experience.
*   **Performance**: Filtering and mappings are memoized using `useMemo` to prevent unnecessary re-computations during rapid typing in the search field.

### Form Builder UI
The Form Builder was modernized to provide a premium, Material Design 3 inspired experience. 
*   **Theme Integration**: Replaced hardcoded color values with MUI system theme variables to ensure full support for both **Light** and **Dark** modes.
*   **Rich Interactions**: Integrated `@dnd-kit` for smooth field reordering and added micro-animations for feedback during field additions and deletions.

## 🛠️ Technology Stack
- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **UI Library**: Material UI (MUI)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Icons**: MUI Icons
# Questionpro-Task
