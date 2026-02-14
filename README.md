# 🍔 BurgerSaver

> **Save money. Stack ingredients. Get free food.**

BurgerSaver is a gamified savings "micro-app" designed to live inside a fintech host. It turns boring financial goals into a delicious visual experience. Every dollar you save adds a layer to your burger—from the bottom bun to the sesame-topped crown!

---

## Features at a Glance

*   **Visual Savings Engine:** Watch your burger grow in real-time as you save.
    *   $50 = 🥩 Meat Patty
    *   $20 = 🧀 Cheese Slice
    *   $10 = 🍅 Fresh Toppings
*   **Rewards Wallet:** Unlock *real* coupons (mocked) like **Free Fries** or a **BOGO Whopper** when you hit savings milestones.
*   **Plugin Bridge Architecture:** Built to be embedded. It talks to a host app via a `HostBridgeService` to handle user data and payments securely.
*   **Modern Tech:** Built with **Angular 19**, **Tailwind CSS**, and **Signals** for buttery-smooth performance.

---

## Quick Start

### Prerequisites
*   Node.js (v18+)
*   NPM

### Installation

Clone the repo and install dependencies.
*Note: We use some bleeding-edge Angular 19 features, so legacy peer deps might be needed.*

```bash
git clone https://github.com/your-username/burger-saver.git
cd burger-saver
npm install --legacy-peer-deps
```

### Running the App

Fire up the kitchen (dev server):

```bash
npm start
```

Navigate to `http://localhost:4200/`.

---

## How to Play (Demo Mode)

1.  **Add Funds:** Use the "Quick Save" bar at the bottom. Enter `50` and hit **Save**.
2.  **Watch it Stack:** See a meat patty drop onto your burger! 🥩
3.  **Check Rewards:** Switch to the **Wallet** tab to see your progress toward that Free Large Fries coupon. 🍟
4.  **Master Burger:** Can you save **$500** to unlock the top bun?

---

## Architecture

*   **State Management:** Pure Angular Signals (No NgRx boilerplate).
*   **Styling:** Tailwind CSS with a custom "Warm & Tasty" color palette.
*   **Components:** Standalone, lazy-loadable, and mobile-first.

---

## License

This project is open source and available under the [MIT License](LICENSE.md).